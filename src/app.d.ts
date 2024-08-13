/// <reference types="lucia" />
declare namespace Lucia {
    type Auth = import('@/server/auth/lucia').Auth;
    type DatabaseUserAttributes = {
      username: string;
    };
    type DatabaseSessionAttributes = {};
}