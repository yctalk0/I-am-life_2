
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { createUserProfile, getUserProfile } from '@/lib/user';
import parsePhoneNumber from 'libphonenumber-js';

const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(30),
  lastName: z.string().min(1, "Last name is required").max(30),
  dob: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date format" }),
  countryCode: z.string().min(1, "Country code is required"),
  phone: z.string().min(1, "Phone number is required"),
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
        countryCode: '+91',
        phone: '',
    }
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const userProfile = await getUserProfile(currentUser.uid);
        if (userProfile) {
          router.push('/');
        } else {
          // Pre-fill form with available data
          const { displayName, phoneNumber } = currentUser;
          const defaultValues: Partial<ProfileFormValues> = {};
          if (displayName) {
            const nameParts = displayName.split(' ');
            defaultValues.firstName = nameParts[0] || '';
            defaultValues.lastName = nameParts.slice(1).join(' ') || '';
          }
          if (phoneNumber) {
            const parsedPhoneNumber = parsePhoneNumber(phoneNumber);
            if (parsedPhoneNumber) {
              defaultValues.countryCode = `+${parsedPhoneNumber.countryCallingCode}`;
              defaultValues.phone = parsedPhoneNumber.nationalNumber;
            }
          }
          
          // Get existing form values and merge with new ones
          const currentValues = form.getValues();
          form.reset({ ...currentValues, ...defaultValues });
          setLoading(false);
        }
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router, form]);

  const onSubmit = async (data: ProfileFormValues) => {
    if (!user) return;
    try {
      // The date from the input is YYYY-MM-DD, let's convert it to DD/MM/YYYY for storage
      const [year, month, day] = data.dob.split('-');
      const formattedDob = `${day}/${month}/${year}`;

      await createUserProfile(user, {
        firstName: data.firstName,
        lastName: data.lastName,
        dob: formattedDob,
        phone: `${data.countryCode}${data.phone}`,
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
        </div>
        
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-slate-400 mb-2">First Name</label>
            <input 
              {...form.register('firstName')}
              className="w-full bg-slate-800 border-slate-700 rounded-md p-2 text-white text-sm focus:ring-blue-500 focus:border-blue-500 h-9"
            />
            {form.formState.errors.firstName && <p className="text-red-500 text-sm mt-1">{form.formState.errors.firstName.message}</p>}
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-slate-400 mb-2">Last Name</label>
            <input 
              {...form.register('lastName')}
              className="w-full bg-slate-800 border-slate-700 rounded-md p-2 text-white text-sm focus:ring-blue-500 focus:border-blue-500 h-9"
            />
            {form.formState.errors.lastName && <p className="text-red-500 text-sm mt-1">{form.formState.errors.lastName.message}</p>}
          </div>

          <div>
            <label htmlFor="dob" className="block text-sm font-medium text-slate-400 mb-2">Date of Birth</label>
            <input 
              type="date"
              {...form.register('dob')}
              className="w-full bg-slate-800 border-slate-700 rounded-md p-2 text-white text-sm focus:ring-blue-500 focus:border-blue-500 [color-scheme:dark] h-9"
            />
            {form.formState.errors.dob && <p className="text-red-500 text-sm mt-1">{form.formState.errors.dob.message}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-slate-400 mb-2">Phone Number</label>
            <div className="flex gap-2">
                <input
                    {...form.register('countryCode')}
                    placeholder="Code"
                    className="w-20 bg-slate-800 border-slate-700 rounded-md p-2 text-white text-sm focus:ring-blue-500 focus:border-blue-500 h-9"
                />
                <input
                    type="tel"
                    {...form.register('phone')}
                    className="w-full bg-slate-800 border-slate-700 rounded-md p-2 text-white text-sm focus:ring-blue-500 focus:border-blue-500 h-9"
                />
            </div>
            {(form.formState.errors.countryCode || form.formState.errors.phone) && <p className="text-red-500 text-sm mt-1">{form.formState.errors.countryCode?.message || form.formState.errors.phone?.message}</p>}
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
          >
            Save & Continue
          </button>
        </form>
        <p className="text-center text-slate-400 text-sm mt-4 italic">
            This helps us calculate your Daily Mood Prediction as per numerology.
        </p>
      </div>
    </div>
  );
};

export default ProfileSetupPage;
