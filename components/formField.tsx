import React from 'react'
import {
    FormControl,
    FormDescription,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
// FIX 1: Import all necessary types
import { Controller, FieldValues, Control, Path } from 'react-hook-form' 

interface FormFieldProps <T extends FieldValues>{
    control: Control<T>;
    name: Path<T>;
    label: string;
    placeholder?: string;
    type?: 'text' | 'email' | 'password' | 'file'
}

// FIX 2 & 3: Declared Generic <T> and used block body for clarity
const FormField = <T extends FieldValues>({control, name, label, placeholder, type = "text"}: FormFieldProps<T>) => (
    <Controller 
            name={name} 
            control={control} 
            // FIX 4: Corrected render syntax: ({ field }) => (...)
            render={({ field }) => (
                <FormItem>
                    {/* FIX 5: Used dynamic label prop */}
                    <FormLabel className='label'>{label}</FormLabel>
                    <FormControl>
                        {/* FIX 6: Used dynamic placeholder and type props */}
                        <Input 
                            className='input'
                            placeholder={placeholder} 
                            type={type} 
                            {...field} 
                        />
                    </FormControl>
                    
                    <FormMessage />
                </FormItem>
            )}
        />
)
        // Component now returns the Controller
        
    


export default FormField