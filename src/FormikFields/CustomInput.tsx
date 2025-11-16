import { Input } from "@heroui/input";
import _ from 'lodash'
import { FieldProps } from "formik";
import React from 'react'
import { GoEye, GoEyeClosed } from 'react-icons/go'
import "./custom.css";

type LabelPlacement = "outside" | "outside-left" | "outside-top" | "inside";
type Variants = "flat" | "bordered" | "underlined" | "faded";

interface CustomInputProps extends FieldProps {
    type?: string;
    label?: string;
    disabled?: boolean;
    value?: any;
    onChange?: (value: any) => void;
    variant?: Variants;
    labelPlacement?: LabelPlacement;
    className?: string;
    placeholder?: string;
}


const CustomInput: React.FC<CustomInputProps> = ({
    field: { ...fields },
    form: { touched, errors },
    ...props
}) => {
    const { type, label, disabled, value, variant, onChange, placeholder, labelPlacement, className } = props;
    const error = Boolean(_.get(touched, fields?.name) && _.get(errors, fields?.name));

    const [isVisible, setIsVisible] = React.useState(false);

    const toggleVisibility = () => setIsVisible(!isVisible);

    return (
        <div>
            <Input
                type={type === 'password' ? isVisible ? "text" : "password" : type}
                label={label}
                className={className}
                onChange={(e) => onChange && onChange(e?.target?.value)}
                value={value}
                disabled={disabled}
                placeholder={placeholder}
                variant={variant || "bordered"} 
                labelPlacement={labelPlacement || 'outside-top'}
                endContent={
                    type === 'password' && (<button className="focus:outline-none" type="button" onClick={toggleVisibility}>
                        {isVisible ? (
                            <GoEye className="text-2xl text-default-400 pointer-events-none" />
                        ) : (
                            <GoEyeClosed className="text-2xl text-default-400 pointer-events-none" />
                        )}
                    </button>)
                }
                classNames={{
                    label: "!text-black !pb-0",
                    inputWrapper: `${disabled ? "!bg-gray-100 !cursor-not-allowed" : ""}`
                }}
            />
            {error && <span className="text-[12px] text-danger ms-2">{errors[fields?.name] as string}</span>}
        </div>
    )
}

export default CustomInput
