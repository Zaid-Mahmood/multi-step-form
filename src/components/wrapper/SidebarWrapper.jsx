import React, { useContext } from 'react';
import StepFormContext from '../../context api/StepFormContext';
const SidebarWrapper = ({ children }) => {
    const sidebarSteps = [
        {label: "STEP 1", value: "Your Info" },
        {label: "STEP 2", value: "Select Plans" },
        {label: "STEP 3", value: "Add Ons" },
        {label: "STEP 4", value: "Summary" },
    ];

    const { step } = useContext(StepFormContext);
    return (
        <div className='bg-sky-500/15 py-24'>
            <div className='bg-white w-2/3 h-full p-4 flex mx-auto rounded-xl'>
                <div className='relative'>
                    <img src={`${process.env.PUBLIC_URL}/assets/bg-sidebar-desktop.svg`} alt="sidebar-img" />
                    <div className='absolute left-[25%] -translate-x-[25%] top-4'>
                        {sidebarSteps.map((item, id) => {
                            const isStepHighlighted = step === id + 1;
                            return (
                                <div className='flex items-center' key={id}>
                                    <div
                                        className={`h-fit px-2 py-0.25 rounded-full border-white ${(isStepHighlighted) && 'bg-sky-500/100'}`} >
                                            { id + 1}
                                    </div>
                                    <div className='flex flex-col text-left uppercase mx-2'>
                                        <p>{item.label}</p>
                                        <p>{item.value}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className='w-full'>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default SidebarWrapper;
