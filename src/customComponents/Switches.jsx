import { useContext } from "react";
import StepFormContext from "../context api/StepFormContext";

const Switches = () => {
    const {toggleSwitch , toggleSwtichFunction} = useContext(StepFormContext);
    const planType = [
        { monthly: 'Monthly', yearly: 'Yearly' }
    ]
    return (
        <div>
            <div className='flex justify-center bg-gray-200 py-2 rounded-lg'>
                {planType.map((item, id) => (
                    <div className='flex items-center justify-center w-full' key={id}>
                        <p className={`${toggleSwitch ? 'text-blue-800 font-bold' : 'text-gray-500'} mx-5`}>{item.monthly}</p>
                        <div className='rounded-3xl w-[10%] bg-blue-800 py-3 relative cursor-pointer' onClick={toggleSwtichFunction}>
                            <div className={`${toggleSwitch ? 'rounded-full w-2 bg-white p-2 absolute inset-y-1/2 -translate-y-1/2 left-0  transition-all duration-300 ease-in-out' : 'hidden'}`}>
                            </div>
                            <div className={`${!toggleSwitch ? 'rounded-full w-2 bg-white p-2 absolute inset-y-1/2 -translate-y-1/2 right-0  transition-all duration-300 ease-in-out' : 'hidden'}`}>
                            </div>
                        </div>
                        <p className={`${!toggleSwitch ? 'text-blue-800 font-bold' : 'text-gray-500'} mx-5`}>{item.yearly}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Switches
