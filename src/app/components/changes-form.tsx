"use client"
import { updateUser } from '../actions/updateUser';
import { useState } from 'react';

const ChangesForm = ({ userId, initialData }) => {
  const [formData, setFormData] = useState({
    firstName: initialData.firstName || '',
    lastName: initialData.lastName || '',
    email: initialData.email || '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const form = new FormData(e.target);
    await updateUser(form, userId);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 flex flex-col items-center gap-y-2">
      <input 
        name="firstName" 
        type="text" 
        className="input input-bordered w-full max-w-xs" 
        placeholder="First Name" 
        value={formData.firstName} 
        onChange={handleChange} 
      />
      <input 
        name="lastName" 
        type="text" 
        className="input input-bordered w-full max-w-xs" 
        placeholder="Last Name" 
        value={formData.lastName} 
        onChange={handleChange} 
      />
      <input 
        name="email" 
        type="email" 
        className="input input-bordered w-full max-w-xs" 
        placeholder="Email" 
        value={formData.email} 
        onChange={handleChange} 
      />
      <input 
        name="password" 
        type="password" 
        className="input input-bordered w-full max-w-xs" 
        placeholder="Password" 
        value={formData.password} 
        onChange={handleChange} 
      />
      <input
        name="confirmPassword"
        type="password"
        className="input input-bordered w-full max-w-xs"
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={handleChange}
      />
      <button type="submit">Update</button>
    </form>
  );
};

export { ChangesForm };