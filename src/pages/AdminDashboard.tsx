import { Box , Heading, Text, Button, VStack, Table, Thead, Tbody, Tr, Th, Td } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
    const navigate = useNavigate();

    const handlelogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };
    return (
        <Box p={7}>
            <Heading mb={8}>
                Admin Dashboard
            </Heading>
            <VStack align="start" gap={4}>
                <Text fontSize="lg">
                    Manage users
                </Text>
                <Table variant="simple">
                    <Thead>
                        <Tr>
                            <Th>Name</Th>
                            <Th>Email</Th>
                            <Th>Password</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        
                            <Tr>
                                <Td>Piyush Prasad</Td>
                                <Td>piyushprasad07@gmail.com</Td>
                                <Td>piyush</Td>
                            </Tr>
                        
                    </Tbody>
                </Table>
                <Button colorScheme="red" onClick={handlelogout}>
                    Logout 
                </Button>
            </VStack>
        </Box>
    )
}