import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
export function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const {
    login
  } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      navigate('/upload');
    } else {
      setError('Invalid password. Please try again.');
    }
  };
  return <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full space-y-8 bg-card p-8 rounded-xl shadow-lg border border-border">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Lock className="h-6 w-6 text-primary" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-foreground">
            Nazafat Khidmat
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter password to access the portal
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <Input type="password" placeholder="Enter password" value={password} onChange={e => {
            setPassword(e.target.value);
            setError('');
          }} error={error} autoFocus />
          </div>
          <Button type="submit" className="w-full" size="lg">
            Enter Portal
          </Button>
        </form>
      </div>
    </div>;
}