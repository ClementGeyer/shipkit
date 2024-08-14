'use server';

import { cookies } from 'next/headers';
import { Argon2id } from 'oslo/password';
import { prisma } from '@/server/prisma';
import { lucia } from '@/server/auth/lucia';
import { redirect } from 'next/navigation';

const updateUser = async (formData: FormData, userId: string) => {
  const formDataRaw = {
    firstName: formData.get('firstName') as string,
    lastName: formData.get('lastName') as string,
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    confirmPassword: formData.get('confirmPassword') as string,
  };

  try {
    // Check if the user exists
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Validate password change if password fields are provided
    let updatedPassword = user.hashedPassword;
    if (formDataRaw.password && formDataRaw.confirmPassword) {
      if (formDataRaw.password !== formDataRaw.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      updatedPassword = await new Argon2id().hash(formDataRaw.password);
    }

    // Update user data
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        firstName: formDataRaw.firstName || user.firstName,
        lastName: formDataRaw.lastName || user.lastName,
        email: formDataRaw.email || user.email,
        hashedPassword: updatedPassword,
      },
    });

    // Update session if the email is changed
    if (formDataRaw.email && formDataRaw.email !== user.email) {
      //await lucia.invalidateAllUserSessions(user.id); // Invalidate old sessions
      const session = await lucia.createSession(updatedUser.id, {});
      const sessionCookie = lucia.createSessionCookie(session.id);

      cookies().set(
        sessionCookie.name,
        sessionCookie.value,
        sessionCookie.attributes
      );
    }
  } catch (error) {
    // TODO: add error feedback yourself
    // https://www.robinwieruch.de/next-forms/
  }

  redirect('/dashboard');
};

export { updateUser };