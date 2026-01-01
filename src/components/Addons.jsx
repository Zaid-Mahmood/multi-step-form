import { useContext } from 'react';
import StepFormContext from '../context api/StepFormContext';
const Addons = () => {
  const { yearlyAddons, monthlyAddons, toggleSwitch, checked, changeCheckValue } = useContext(StepFormContext);
  return (
    <div>
      <h1>Pick add-ons</h1>
      <p>Add-ons help enhance your gaming experience.</p>
      <div className='py-16'>
        {toggleSwitch ?
          <>
            {monthlyAddons.map((item, id) => (
              <div className={`flex justify-between items-center ${checked.includes(id + 1) && 'border-2 rounded-xl border-blue-500'} p-2 my-2`} key={id}>
                <div>
                  <input
                    type="checkbox"
                    checked={checked.some(checked => checked.id === item.id)}
                    onChange={() => changeCheckValue(item.id)}
                  />
                </div>
                <div className='text-left w-2/4'>
                  <p>{item.title}</p>
                  <p>{item.subtitle}</p>
                </div>
                <div>
                  ${item.rate}/mon
                </div>
              </div>
            ))}
          </>
          :
          <>
            {yearlyAddons.map((item, id) => (
              <div className={`flex justify-between items-center ${checked.includes(id + 1) && 'border-2 rounded-xl border-blue-500'} p-2 my-2`} key={id}>
                <div>
                   <input
                  type="checkbox"
                  checked={checked.some(checked => checked.id === item.id)}
                  onChange={() => changeCheckValue(item.id)}
                />
                 </div>
                <div className='text-left w-2/4'>
                  <p>{item.title}</p>
                  <p>{item.subtitle}</p>
                </div>
                <div>
                  ${item.rate}/yr
                </div>
              </div>
            ))}
          </>
        }
      </div>
    </div>
  )
}

export default Addons;
