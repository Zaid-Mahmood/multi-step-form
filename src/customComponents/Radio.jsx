import React, { useContext } from 'react'
import { IoIosCheckbox } from "react-icons/io";
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import StepFormContext from '../context/StepFormContext';
const Radio = ({ id }) => {
    const { checked , changeCheckValue } = useContext(StepFormContext);
    return (
        <div>
            {checked.includes(id) ?
                <IoIosCheckbox onClick={() => changeCheckValue(id)} />
                :
                <MdOutlineCheckBoxOutlineBlank onClick={() => changeCheckValue(id)} />
            }
        </div>
    )
}

export default Radio;
