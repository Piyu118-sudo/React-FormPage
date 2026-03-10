import { Box, Heading, Text, VStack, Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
    const navigate = useNavigate();

    const handlelogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };
    return (
        <Box p={6}>
            <Heading mb={5}>
                User Dashboard
            </Heading>
            <VStack align="start" gap={4}>
                <Text>Welcome to your dashboard.</Text>
                <Text>You are logged in as a user.</Text>

                <Button colorScheme="red" onClick={handlelogout}>
                    Logout
                </Button>
            </VStack>
        </Box>
    )
}