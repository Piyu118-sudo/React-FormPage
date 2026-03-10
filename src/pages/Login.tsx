import { useNavigate, Link } from "react-router-dom";
import {
    Box,
    Heading,
    Button,
    Input,
    VStack,
    Flex,
    FormControl,
    FormLabel,
    FormErrorMessage,
    Text,
} from "@chakra-ui/react";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const loginSchema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Minimum 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function Login() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        console.log("Login Data:", data);

        // simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // mock role logic
        const role = data.email === "admin@test.com" ? "admin" : "user";

        // fake token
        const fakeToken = "mock-jwt-token";

        localStorage.setItem("token", fakeToken);
        localStorage.setItem("role", role);

        if (role === "admin") {
            navigate("/admin");
        } else {
            navigate("/user");
        }
    };

    return (
        <Flex minH="100vh" align="center" justify="center" bg="gray.900">
            <MotionBox
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                p={8}
                bg="white"
                rounded="lg"
                shadow="lg"
                w="400px"
            >
                <Heading mb={6} textAlign="center">
                    Login
                </Heading>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <VStack gap={4}>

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

                        <Button
                            colorScheme="blue"
                            w="full"
                            type="submit"
                            isLoading={isSubmitting}
                        >
                            Login
                        </Button>

                        <Text fontSize="sm">
                            Don't have an account?{" "}
                            <Link to="/register" style={{ color: "blue" }}>
                                Register
                            </Link>
                        </Text>

                    </VStack>
                </form>
            </MotionBox>
        </Flex>
    );
}