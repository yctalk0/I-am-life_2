
"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { auth, uploadFile } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { addHealthReport } from '@/lib/user';
import { useRouter } from 'next/navigation';

const reportSchema = z.object({
  details: z.string().min(1, "Details are required"),
  file: z.any().refine((files) => files?.length == 1, "File is required."),
});

type ReportFormValues = z.infer<typeof reportSchema>;

const HealthPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportSchema),
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router]);

  const onSubmit = async (data: ReportFormValues) => {
    if (!user) return;
    setUploading(true);
    try {
      const file = data.file[0];
      const reportId = Date.now().toString();
      const filePath = `userUploads/${user.uid}/health/${reportId}.${file.name.split('.').pop()}`;
      const fileUrl = await uploadFile(file, filePath);

      await addHealthReport(user.uid, {
        fileUrl,
        fileType: file.type,
        details: data.details,
      });
      
      form.reset();
      alert('Health report uploaded successfully!');
    } catch (error) {
      console.error("Error uploading report:", error);
      alert('Failed to upload report. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="bg-[#1a2634] min-h-screen text-white">
      <div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm border-b border-[#2a3844]">
        <div className="flex justify-between items-center px-4 py-3 mt-9">
          <Link href="/dashboard?tab=deep" className="text-white hover:text-[#00ffcc] cursor-pointer no-underline">
            <i className="fas fa-arrow-left text-lg"></i>
          </Link>
          <div className="text-lg font-semibold text-white">Health</div>
          <div />
        </div>
      </div>
      <div className="pt-24 pb-16 px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Upload Health Report</h1>
          <p className="text-white/70">Add a new health document to your records.</p>
        </div>

        <div className="max-w-lg mx-auto bg-[#2a3844] p-6 rounded-lg">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="details" className="block text-sm font-medium text-slate-400 mb-2">Details</label>
              <textarea
                {...form.register('details')}
                className="w-full bg-slate-800 border-slate-700 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500"
                rows={4}
              />
              {form.formState.errors.details && <p className="text-red-500 text-sm mt-1">{form.formState.errors.details.message}</p>}
            </div>

            <div>
              <label htmlFor="file" className="block text-sm font-medium text-slate-400 mb-2">Report File</label>
              <input
                type="file"
                {...form.register('file')}
                className="w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {form.formState.errors.file && <p className="text-red-500 text-sm mt-1">{form.formState.errors.file.message}</p>}
            </div>

            <button
              type="submit"
              disabled={uploading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 disabled:bg-slate-500"
            >
              {uploading ? 'Uploading...' : 'Upload Report'}
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
            <Link href="/dashboard?tab=deep" className="bg-[#00ffcc] text-[#1a2634] py-3 px-6 rounded-md font-medium hover:bg-[#00ffcc]/80 no-underline !rounded-button">
                Back to Dashboard
            </Link>
        </div>
      </div>
    </div>
  );
};

export default HealthPage;
