
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { auth, firestore } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';

const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(30),
  lastName: z.string().min(1, "Last name is required").max(30),
  dob: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date format" }),
  email: z.string().email(),
  phone: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const ProfileSetupPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
        firstName: '',
        lastName: '',
        dob: '',
        email: '',
        phone: '',
    }
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        console.log("Current user:", currentUser);
        console.log("User email:", currentUser.email);
        setUser(currentUser);
        form.setValue('email', currentUser.email || '');
        form.setValue('phone', currentUser.phoneNumber || '');
        setLoading(false);
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router, form]);

  const onSubmit = async (data: ProfileFormValues) => {
    if (!user) return;
    try {
      await setDoc(doc(firestore, 'users', user.uid), {
        uid: user.uid,
        firstName: data.firstName,
        lastName: data.lastName,
        dob: data.dob,
        email: data.email,
        phone: data.phone,
        loginMethod: user.providerData[0].providerId,
        createdAt: new Date().toISOString(),
      });
      router.push('/permissions');
    } catch (error) {
      console.error("Error saving profile:", error);
    }
  };
  
  if (loading) {
      return <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Complete Your Profile</h1>
          <p className="text-slate-400">This helps us calculate your numerology.</p>
        </div>
        
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-slate-400 mb-2">First Name</label>
            <input 
              {...form.register('firstName')}
              className="w-full bg-slate-800 border-slate-700 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500"
            />
            {form.formState.errors.firstName && <p className="text-red-500 text-sm mt-1">{form.formState.errors.firstName.message}</p>}
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-slate-400 mb-2">Last Name</label>
            <input 
              {...form.register('lastName')}
              className="w-full bg-slate-800 border-slate-700 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500"
            />
            {form.formState.errors.lastName && <p className="text-red-500 text-sm mt-1">{form.formState.errors.lastName.message}</p>}
          </div>

          <div>
            <label htmlFor="dob" className="block text-sm font-medium text-slate-400 mb-2">Date of Birth</label>
            <input 
              type="date"
              {...form.register('dob')}
              className="w-full bg-slate-800 border-slate-700 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500"
            />
            {form.formState.errors.dob && <p className="text-red-500 text-sm mt-1">{form.formState.errors.dob.message}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
            <input 
              type="email"
              {...form.register('email')}
              className="w-full bg-slate-800 border-slate-700 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500"
            />
            {form.formState.errors.email && <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-slate-400 mb-2">Phone Number</label>
            <input 
              type="tel"
              {...form.register('phone')}
              className="w-full bg-slate-800 border-slate-700 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500"
            />
             {form.formState.errors.phone && <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>}
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
          >
            Save & Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetupPage;
