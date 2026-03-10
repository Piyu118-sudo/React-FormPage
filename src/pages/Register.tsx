import { useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    Input,
    VStack,
    Heading,
    Flex,
    FormControl,
    FormLabel,
    FormErrorMessage
} from "@chakra-ui/react";

import { motion } from "framer-motion";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import api from "../services/api";

const MotionBox = motion(Box);


// Zod Validation Schema
const registerSchema = z
    .object({
        name: z.string().min(3, "Name must be at least 3 characters"),
        email: z.string().email("Invalid email"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        confirmPassword: z.string()
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"]
    });

type RegisterFormData = z.infer<typeof registerSchema>;

export default function Register() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema)
    });

    const onSubmit = async (data: RegisterFormData) => {
        try {
            await api.post("/auth/register", {
                name: data.name,
                email: data.email,
                password: data.password
            });

            alert("Registration successful!");

            // Redirect to login
            navigate("/login");

        } catch (error) {
            console.error(error);
            alert("Registration failed");
        }
    };

    return (
        <Flex minH="100vh" align="center" justify="center" bg="gray.900">
            <MotionBox
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                bg="white"
                p={8}
                rounded="lg"
                shadow="lg"
                w="400px"
            >
                <Heading mb={6} textAlign="center">
                    Create Account
                </Heading>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <VStack gap={4}>

                        <FormControl isInvalid={!!errors.name}>
                            <FormLabel>Name</FormLabel>
                            <Input {...register("name")} />
                            <FormErrorMessage>
                                {errors.name?.message}
                            </FormErrorMessage>
                        </FormControl>

                        <FormControl isInvalid={!!errors.email}>
                            <FormLabel>Email</FormLabel>
                            <Input type="email" {...register("email")} />
                            <FormErrorMessage>
                                {errors.email?.message}
                            </FormErrorMessage>
                        </FormControl>

                        <FormControl isInvalid={!!errors.password}>
                            <FormLabel>Password</FormLabel>
                            <Input type="password" {...register("password")} />
                            <FormErrorMessage>
                                {errors.password?.message}
                            </FormErrorMessage>
                        </FormControl>

                        <FormControl isInvalid={!!errors.confirmPassword}>
                            <FormLabel>Confirm Password</FormLabel>
                            <Input type="password" {...register("confirmPassword")} />
                            <FormErrorMessage>
                                {errors.confirmPassword?.message}
                            </FormErrorMessage>
                        </FormControl>

                        <Button
                            colorScheme="blue"
                            width="full"
                            type="submit"
                            isLoading={isSubmitting}
                        >
                            Register
                        </Button>

                    </VStack>
                </form>
            </MotionBox>
        </Flex>
    );
}