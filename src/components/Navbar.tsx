import { Box, Flex, Button, Heading, Spacer } from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    return (
        <Box px={6} py={4} bg="gray.800" color="white">
            <Flex align="center">
                <Heading size="md">Form</Heading>

                <Spacer />

                {!token && (
                    <>
                        <Button as={Link} to="/login" colorScheme="blue" mr={3}>
                            Login
                        </Button>

                        <Button as={Link} to="/register" colorScheme="green">
                            Register
                        </Button>
                    </>
                )}

                {token && (
                    <>
                        {role === "admin" && (
                            <Button as={Link} to="/admin" mr={3}>
                                Admin Dashboard
                            </Button>
                        )}

                        {role === "user" && (
                            <Button as={Link} to="/user" mr={3}>
                                User Dashboard
                            </Button>
                        )}

                        <Button colorScheme="red" onClick={handleLogout}>
                            Logout
                        </Button>
                    </>
                )}
            </Flex>
        </Box>
    );
}