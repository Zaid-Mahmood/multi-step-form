import React, { useContext } from 'react'
import PersonalInfo from './PersonalInfo';
import SelectPlan from './SelectPlan';
import Addons from './Addons';
import FinishingUp from './FinishingUp';
import Thanks from './Thanks';
import StepFormContext from '../context api/StepFormContext';
const SideBarContent = () => {
    const { step, selectStep, goBackStep } = useContext(StepFormContext);


    return (
        <div className='relative h-full w-[75%] mx-auto'>
            {step === 1 ?
                <PersonalInfo />
                : step === 2 ?
                    <SelectPlan />
                    : step === 3 ?
                        <Addons />
                        : step === 4 ?
                            <FinishingUp />
                            :
                            <Thanks />
            }
            {step === 4 ?
                <div className='absolute right-0 bottom-0 bg-blue-800 rounded-sm px-4 py-2'>
                    <button onClick={() => selectStep(2)} className='cursor-pointer'>Confirm</button>
                </div>
                : 
                (step > 1 && step <= 3)
                    ?
                    <div className='absolute right-0 bottom-0 bg-blue-800 rounded-sm px-4 py-2'>
                        <button onClick={() => selectStep(1)} className='cursor-pointer'>Next Step</button>
                    </div>
                    :
                    null
            }

            {step > 1 && step <= 4 &&
                <div className='absolute left-0 bottom-0 bg-gray-200 rounded-sm px-4 py-2'>
                    <button onClick={() => goBackStep(1)} className='cursor-pointer'>Go Back</button>
                </div>
            }
        </div>
    )
}

export default SideBarContent;
