import 'react-phone-input-2/lib/style.css';
import PhoneInput from 'react-phone-input-2';
import _ from 'lodash';
import './custom.css'
import React from 'react';
import { FieldProps } from "formik";

interface CustomPhoneNumberInputProps extends FieldProps {
    label?: string;
    value?: any;
    onChange?: (value: any) => void;
    className?: string;
}

const CustomPhoneNumberInput: React.FC<CustomPhoneNumberInputProps> = ({
    field: { ...fields },
    form: { touched, errors },
    ...props
}) => {
    const { label, value, onChange, className, ...rest } = props;

    const error = Boolean(_.get(touched, fields?.name) && _.get(errors, fields?.name));

    React.useEffect(() => {
        // for tabIndex change in phone Input
        let selectedFlagDiv = document.getElementsByClassName('selected-flag')
        selectedFlagDiv[0].setAttribute("tabIndex", '1')
    }, []);

    return (
        <div className={className}>
            {label && <label data-slot="label" className="z-10 origin-top-left shrink-0 rtl:origin-top-right subpixel-antialiased block text-small relative pointer-events-auto will-change-auto duration-200! ease-out! motion-reduce:transition-none transition-[transform,color,left,opacity,translate,scale] text-black! pb-0!">{label}</label>}
            <PhoneInput
                {...fields}
                {...rest}
                value={value}
                onChange={onChange}
            />
            {error && <span className="text-sm text-danger ms-2">{errors[fields?.name] as string}</span>}
        </div>
    );
};

export default CustomPhoneNumberInput
