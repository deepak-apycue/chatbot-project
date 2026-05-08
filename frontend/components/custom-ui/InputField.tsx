
import { useState } from "react";
import { Field, FieldDescription, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"
import { Eye, EyeClosed, EyeOff } from "lucide-react";


export function InputField({ label, placeholder, typeofInput, message, value, handleChange }: { label: string; placeholder: string; typeofInput: string; message?: string; value: string; handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {

    const [showPassword, setShowPassword] = useState(false);

    const isPassword = typeofInput === "password";

    return (
        <Field className="gap-1.5">
            <FieldLabel htmlFor={label.toLowerCase().replace(/\s+/g, "-")}>{label}</FieldLabel>
            <div className="relative">
                <Input
                    id={label.toLowerCase().replace(/\s+/g, "-")}
                    name={label.toLowerCase().replace(/\s+/g, "-")}
                    type={isPassword && showPassword ? "text": typeofInput}
                    placeholder={placeholder}
                    value={value}
                    onChange={handleChange}
                    className={isPassword ? "pr-10" : ""}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 p-1 cursor-pointer top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none">
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                )}
            </div>

            <FieldDescription>
                {message}
            </FieldDescription>
        </Field>
    )
}

{/* <InputGroup>
    <InputGroupInput
        id="inline-end-input"
        type="password"
        placeholder="Enter password"
    />
    <InputGroupAddon align="inline-end">
        <EyeOffIcon />
    </InputGroupAddon>
</InputGroup> */}