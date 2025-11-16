import React, { useRef } from "react";
import { FieldProps } from "formik";
import _ from "lodash";
import { Input } from "@heroui/input"; // ✅ use HeroUI Input
import "./custom.css";

type LabelPlacement = "outside" | "outside-left" | "outside-top" | "inside";
type Variants = "flat" | "bordered" | "underlined" | "faded";

interface CustomFileInputProps extends FieldProps {
    label?: string;
    disabled?: boolean;
    value?: any;
    onChange?: (value: File | null) => void;
    className?: string;
    placeholder?: string;
    accept?: string; // e.g. "image/*" or ".jpg,.png"
    variant?: Variants;
    labelPlacement?: LabelPlacement;
}

const CustomFileInput: React.FC<CustomFileInputProps> = ({
    field: { ...fields },
    form: { touched, errors },
    ...props
}) => {
    const { label, disabled, value, onChange, className, placeholder, accept, variant, labelPlacement } = props;
    const error = Boolean(_.get(touched, fields?.name) && _.get(errors, fields?.name));

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        if (onChange) onChange(file);
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className={`flex flex-col gap-1 ${className || ""}`}>
            <Input
                readOnly
                label={label}
                value={
                    value
                        ? typeof value === "string"
                            ? value.split("/").pop()   // show filename if path string
                            : (value as File).name     // show name if File object
                        : ""
                }
                placeholder={placeholder || "Choose a file..."}
                onClick={handleClick}
                disabled={disabled}
                variant={variant || "bordered"}
                labelPlacement={labelPlacement || 'outside-top'}
                classNames={{
                    label: "!text-black !pb-0"
                }}
            />

            {/* Hidden native file input */}
            <input
                type="file"
                ref={fileInputRef}
                hidden
                disabled={disabled}
                accept={accept}
                onChange={handleFileChange}
            />

            {error && (
                <span className="text-[12px] text-danger ms-2">
                    {errors[fields?.name] as string}
                </span>
            )}
        </div>
    );
};

export default CustomFileInput;
