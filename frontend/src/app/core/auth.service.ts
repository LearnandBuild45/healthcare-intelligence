import { Injectable } from '@angular/core';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role?: 'ADMIN' | 'DOCTOR' | 'STAFF';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly basePath = '/api/auth';

  async getSession(): Promise<AuthUser | null> {
    const response = await fetch(`${this.basePath}/get-session`, { credentials: 'include' });
    if (!response.ok) throw new Error('Unable to check your sign-in status. Please try again.');
    const data = await response.json() as { user?: AuthUser } | null;
    return data?.user ?? null;
  }

  async signIn(email: string, password: string): Promise<void> {
    await this.post('/sign-in/email', { email, password });
  }

  async signUp(name: string, email: string, password: string): Promise<void> {
    await this.post('/sign-up/email', { name, email, password });
  }

  async requestPasswordReset(email: string): Promise<void> {
    await this.post('/forget-password', {
      email,
      redirectTo: `${window.location.origin}/reset-password`
    });
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await this.post('/reset-password', { token, newPassword });
  }

  async signOut(): Promise<void> {
    await this.post('/sign-out', {});
  }

  private async post(path: string, body: Record<string, string>): Promise<void> {
    const response = await fetch(`${this.basePath}${path}`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await response.json().catch(() => ({})) as { message?: string; error?: string };
    if (!response.ok) {
      throw new Error(data.message ?? data.error ?? 'The request could not be completed. Please try again.');
    }
  }
}
