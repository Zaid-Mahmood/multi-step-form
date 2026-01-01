import Switches from "../customComponents/Switches";
import StepFormContext from "../context api/StepFormContext";
import { useContext} from "react";
const SelectPlan = () => {
  const { toggleSwitch, setSelectFunction , selectMode ,monthlyPlan , yearlyPlan } = useContext(StepFormContext);
  
  return (
      <div>
      <h1>Select your plan</h1>
      <p>You have the option of monthly or yearly billing</p>

      <div className='flex justify-between my-12'>
        {toggleSwitch ?
          <>
            {monthlyPlan.map((item, id) => (
              <div className={`border-2 ${selectMode === id ? 'border-blue-800' : 'border-gray-500'} rounded-xl w-[30%] p-4 cursor-pointer`} key={id} onClick={() => setSelectFunction(id)}>
                <img className='mb-10' src={item.icon} alt="arcade-img" />
                <p>{item.title}</p>
                <p>${item.price}/mon</p>
              </div>
            ))}
          </>
          :
          <>
            {yearlyPlan.map((item, id) => (
              <div className={`border-2 ${selectMode === id ? 'border-blue-800' : 'border-gray-500'} rounded-xl w-[30%] p-4 cursor-pointer`} key={id} onClick={() => setSelectFunction(id)}>
                <img className='mb-10' src={item.icon} alt="arcade-img" />
                <p>{item.title}</p>
                <p>${item.price}/yr</p>
                <p>{item.freePkg}</p>
              </div>
            ))}
          </>
        }
      </div>
      <div>
        <Switches />
      </div>

    </div>
  )
}

export default SelectPlan;
