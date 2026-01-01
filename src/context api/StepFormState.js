import React, { useState, useEffect } from 'react'
import StepFormContext from "./StepFormContext";
import { monthlyPlan, yearlyPlan } from '../customComponents/Plans';
import { monthlyAddons, yearlyAddons } from '../customComponents/Addons';
const StepFormState = (props) => {
    const [step, setStep] = useState(1);
    const [toggleSwitch, setToggleSwitch] = useState(true);
    const [checked, setChecked] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const [selectMode, setSelectMode] = useState(0);
    const [changeComponent  , setChangeComponent] = useState(false);
    const selectStep = (id) => {
        setStep((prev) => prev + id)
    }
    const goBackStep = (id) => {
        setStep((prev) => prev - id)
    }
    const toggleSwtichFunction = () => {
        setToggleSwitch(!toggleSwitch)
    }
    const changeCheckValue = (id) => {
        // Find the addon based on its id
        const findAddons = toggleSwitch ?
            monthlyAddons.find((item) => item.id === id)
            :
            yearlyAddons.find((item) => item.id === id)
        // Update the checked state
        setChecked((prevChecked) => {
            if (prevChecked.some(item => item.id === id)) {
                // If it's already checked, remove it from the checked state and selectedItems
                return prevChecked.filter(item => item.id !== id); // Remove object from checked
            } else {
                // If it's not checked, add it to both checked and selectedItems
                return [...prevChecked, findAddons]; // Add the whole object to checked
            }
        });
    };
    const setSelectFunction = (id) => {
        if (toggleSwitch) {
            const selectedItem = monthlyPlan.find((item) => item.id === id + 1)
            setSelectedItems([selectedItem])
        } else {
            const selectedItem = yearlyPlan.find((item) => item.id === id + 1)
            setSelectedItems([selectedItem])
        }
        setSelectedItems((prevState) => {
            const itemsExist = prevState.some((item) => item.id === selectedItems.id)
            if (!itemsExist) {
                return [...prevState, selectedItems]
            }
            return prevState;
        })
        setSelectMode(id)
    }
    useEffect(() => {
        if (toggleSwitch) {
            setSelectedItems([monthlyPlan.find((item) => item.id === selectMode + 1)])
        } else {
            setSelectedItems([yearlyPlan.find((item) => item.id === selectMode + 1)])
        }
    setChecked([]);
        // eslint-disable-next-line
    }, [selectMode, toggleSwitch])
  

    const state = { step, selectStep, goBackStep, toggleSwitch, toggleSwtichFunction, checked, setChecked, changeCheckValue, setSelectFunction, monthlyPlan, yearlyPlan, setSelectMode, selectMode, yearlyAddons, monthlyAddons, selectedItems ,changeComponent  , setChangeComponent , setStep}
    return (
        <StepFormContext.Provider value={state}>
            {props.children}
        </StepFormContext.Provider>
    )
}

export default StepFormState;
