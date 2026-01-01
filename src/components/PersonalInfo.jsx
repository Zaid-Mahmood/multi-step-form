import React, { useContext } from 'react';
import { useForm } from "react-hook-form";
import StepFormContext from '../context api/StepFormContext';

const PersonalInfo = () => {
    const { step, selectStep } = useContext(StepFormContext);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const inputFields = [
        { label: "Name", type: "text", placeholder: "e.g Stephen King" },
        {
            label: "Email Address",
            type: "email",
            placeholder: "e.g StephenKing@lorem.com",
            pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Invalid email address"
            }
        },
        {
            label: "Phone", type: "text", placeholder: "e.g. +1 234 567 890",
            pattern: {
                value: /^\+1\s\d{3}\s\d{3}\s\d{3}$/,
                message: "Invalid Phone Number",
            },
            maxlength: {
                value: 14,
                message: "Maximum 10 digits are allowed!"
            }
        }
    ];

    const onSubmit = (data) => {
        selectStep(1);
    };

    return (
        <div className='text-left mx-auto'>
            <form onSubmit={handleSubmit(onSubmit)}>
                <h1 className='py-3'>
                    Personal Info
                </h1>
                <p className='py-4'>Please provide your name, email address, and phone number.</p>
                <div>
                    {inputFields.map((item, id) => (
                        <div className='py-3' key={id}>
                            <p>{item.label}
                                   {errors[item.label] && (
                                <p className='float-end text-red-600 font-bold'>
                                    {errors[item.label].message || `${item.label} is required`}
                                </p>
                            )}
                            </p>
                         
                            <input
                                className='border-2 border-gray-500 rounded-sm w-full'
                                {...register(item.label, {
                                    required: true,
                                    pattern: item.pattern,
                                    maxLength: item.maxlength
                                })}
                                type={item.type}
                                placeholder={item.placeholder}
                            />
                            
                        </div>
                    ))}
                    {step === 1 && (
                        <button className='absolute right-0 bottom-0 bg-blue-800 rounded-sm px-4 py-2' type='submit'>
                            Next Step
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

export default PersonalInfo;
