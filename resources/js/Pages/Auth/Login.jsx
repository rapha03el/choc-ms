import React from 'react';
import { useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/login', {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen w-full bg-[#eef2f6] flex items-center justify-center p-4 relative overflow-hidden font-sans">
            
            {/* BACKGROUND DECORATIONS */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/3 -translate-y-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/3 translate-y-1/3"></div>
            
            {/* Decorative dots pattern (optional) */}
            <div className="absolute bottom-10 right-10 opacity-20">
                <svg width="100" height="100" fill="currentColor" viewBox="0 0 20 20" className="text-blue-500">
                    <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle fill="currentColor" cx="2" cy="2" r="2"></circle>
                    </pattern>
                    <rect x="0" y="0" width="100" height="100" fill="url(#dots)"></rect>
                </svg>
            </div>

            {/* MAIN FLOATING CONTAINER */}
            <div className="relative z-10 w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
                
                {/* LEFT SIDE - BLUE BRANDING */}
                <div className="w-full md:w-1/2 bg-[#5b73e8] p-12 flex flex-col justify-center items-center relative overflow-hidden">
                    
                    {/* Inner decorative shapes for the blue side */}
                    <div className="absolute top-10 left-10 w-24 h-24 bg-white opacity-10 rounded-full"></div>
                    <div className="absolute bottom-10 right-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>

                    {/* Logo Container */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg mb-8 relative z-10">
                        <img 
                            src="/church-logo.png" 
                            alt="Church of Christ Logo" 
                            className="w-48 h-auto object-contain"
                        />
                    </div>

                    <h1 className="text-3xl font-bold text-white mb-4 text-center relative z-10">
                        Welcome Back!
                    </h1>
                    <p className="text-blue-100 text-center max-w-xs relative z-10">
                        The Pillar and Foundation of the Truth. 
                    </p>
                </div>

                {/* RIGHT SIDE - LOGIN FORM */}
                <div className="w-full md:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center bg-[#f8f9fa]">
                    <div className="w-full max-w-sm mx-auto">
                        
                        <div className="text-center mb-10">
                            <h2 className="text-4xl font-bold text-gray-800">Admin Login</h2>
                        </div>

                        <form onSubmit={submit} className="space-y-5">
                            
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path></svg>
                                    </div>
                                    <input 
                                        type="email" 
                                        value={data.email} 
                                        onChange={e => setData('email', e.target.value)} 
                                        className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 focus:ring-2 focus:ring-[#5b73e8] focus:border-[#5b73e8] transition-all duration-200 outline-none shadow-sm" 
                                        placeholder="Enter your email address"
                                    />
                                </div>
                                {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                                    </div>
                                    <input 
                                        type="password" 
                                        value={data.password} 
                                        onChange={e => setData('password', e.target.value)} 
                                        className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 focus:ring-2 focus:ring-[#5b73e8] focus:border-[#5b73e8] transition-all duration-200 outline-none shadow-sm" 
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={processing} 
                                className="w-full bg-[#5b73e8] hover:bg-[#4a61d1] text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all duration-200 mt-4 disabled:opacity-50"
                            >
                                {processing ? 'Signing in...' : 'Login'}
                            </button>
                        </form>

                        <div className="text-center text-xs text-gray-400 mt-8">
                            &copy; {new Date().getFullYear()} Church of Christ. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}