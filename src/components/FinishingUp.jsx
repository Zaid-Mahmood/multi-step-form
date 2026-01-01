import React from 'react'
import { useContext , useEffect} from 'react';
import StepFormContext from '../context api/StepFormContext';
import SelectPlan from './SelectPlan';
const FinishingUp = () => {
  const { selectedItems, checked, toggleSwitch, changeComponent, setChangeComponent , setStep} = useContext(StepFormContext)
  const selectedTotal = selectedItems.reduce((total, item) => {
    return (total + item.price)
  }, 0);

  const checkedTotal = checked.reduce((total, item) => {
    return (total + item.rate);
  }, 0);

  const grandTotal = parseInt(checkedTotal + selectedTotal);

  const changeComponentFunction = () => {
    setChangeComponent(true)
    setStep(2)
  }

  useEffect(()=>{
    setChangeComponent(false)
    // eslint-disable-next-line
  },[])
  return (
    <div>
      {changeComponent ?
        <SelectPlan />
        :
        <div>
          <h1>Finishing up</h1>
          <p>Double-check everything looks OK before confirming.</p>
          <div className='pt-2 pb-2 bg-blue-100 rounded-sm my-2 p-3'>
            {selectedItems.map((item, id) => (
              <div key={id} className='grid grid-cols-2'>
                <h2>{item.title}</h2>
                <p className='text-end'>${item.price}
                  {toggleSwitch ? '/mon' : '/yr'}
                </p>
              </div>
            ))}
            <div>
              <p className='cursor-pointer' onClick={changeComponentFunction}>Change</p>
            </div>
            <hr />
            <div>
              {checked.map((item, id) => (
                <div className='grid grid-cols-2' key={id}>
                  <p>{item.title}</p>
                  <p className='text-end'>${item.rate}
                    {toggleSwitch ? '/mon' : '/yr'}
                  </p>
                </div>
              ))}
              <div className='grid grid-cols-2'>
                <p>Total per
                  {toggleSwitch ? '/mon' : '/yr'}
                </p>
                <p className='text-end'>${grandTotal}
                  {toggleSwitch ? '/mon' : '/yr'}

                </p>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  )
}

export default FinishingUp;
