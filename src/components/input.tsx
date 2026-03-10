import {
    FormControl,
    FormLabel,
    Input,
    FormErrorMessage
} from "@chakra-ui/react";

import type  { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface Props {
    label: string;
    type?: string;
    placeholder?: string;
    register: UseFormRegisterReturn;
    error?: FieldError;
}

export default function CustomInput({
    label,
    type = "text",
    placeholder,
    register,
    error
}: Props) {
    return (
        <FormControl isInvalid={!!error}>
            <FormLabel>{label}</FormLabel>

            <Input
                type={type}
                placeholder={placeholder}
                {...register}
            />

            <FormErrorMessage>
                {error && error.message}
            </FormErrorMessage>
        </FormControl>
    );
}