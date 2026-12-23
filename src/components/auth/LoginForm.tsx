
"use client";

import { Box, Paper, Typography, TextField, Button } from "@mui/material";
import { useState } from "react";

export default function LoginForm() {

    const [email, setEmail] = useState<string>("")
    const [pass, setPass] = useState<string>("")
    const [isSignUp, setIsSignUp] = useState<boolean>(false)
    const [name, setName] = useState<string>("")
    const [confirmPass, setConfirmPass] = useState<string>("")

    return (

        <Box
            component="main"
            sx={{
                minHeight: "100vh",
                width: "100%",
                backgroundColor: "#F8F3FA",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 3,
            }
            }
        >
            <Paper
                elevation={0}
                sx={{
                    width: "100%",
                    maxWidth: "520px",
                    padding: { xs: 3, sm: 5 },
                    borderRadius: "24px",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E9DDF0",
                    boxShadow: "0 12px 40px rgba(50, 27, 63, 0.06)",
                }}
            >
                <Box sx={{
                    textAlign: "center",
                    mb: 4,
                    display: "flex",
                    flexDirection: "column",

                }}>
                    <Typography variant="h4" sx={{
                        color: "#321B3F"
                    }}>
                        {(isSignUp) ? "Sign-Up to FlowDesk!" : "Welcome back!"}
                    </Typography>

                    <Typography
                        sx={{
                            color: "#713B83",
                            mt: 1,
                            fontWeight: "bold"
                        }}
                    >
                        {(isSignUp) ? "Create Account" : "Sign in to your account"}
                    </Typography>
                </Box>

                <Box sx={{
                    borderRadius: "10px",
                    backgroundColor: "#FFFFFF",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "#FFFFFF",
                        "& fieldset": {
                            borderColor: "#E9DDF0",
                        },
                        "&:hover fieldset": {
                            borderColor: "#713B83",
                        },
                        "&.Mui-focused fieldset": {
                            borderColor: "#D83C9E",
                            borderWidth: "2px",
                        },
                    },
                    "& .MuiInputLabel-root": {
                        color: "#713B83",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                        color: "#D83C9E",
                    },
                }}>
                    {(isSignUp) &&
                        (<TextField
                            id="full name"
                            label="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            type="text"
                            fullWidth
                        />)}

                    <TextField
                        id="email"
                        label="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        fullWidth
                    />
                    <TextField
                        id="pass"
                        label="Password"
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                        type="password"
                        fullWidth

                    />
                    {(isSignUp) &&
                        (<TextField
                            id="confirm"
                            label="Confirm Password"
                            value={confirmPass}
                            onChange={(e) => setConfirmPass(e.target.value)}
                            type="password"
                            fullWidth
                        />)}
                </Box>
                <Button
                    variant="contained"
                    fullWidth
                    sx={{
                        mt: 2,
                        py: 1.5,
                        borderRadius: "12px",
                        backgroundColor: "#713B83",
                        color: "#FFFFFF",
                        fontWeight: 600,
                        textTransform: "none",
                        fontSize: "15px",
                        boxShadow: "none",
                        "&:hover": {
                            backgroundColor: "#5B2D6B",
                            boxShadow: "0 4px 14px rgba(113, 59, 131, 0.2)",
                        },
                    }}
                >
                    {(isSignUp) ? "Sign-Up" : "Login"}
                </Button>

                <Box sx={{ textAlign: "center", mt: 3 }}>
                    <Typography variant="body2" color="#713B83">
                        {(isSignUp) ? "Already have an account? " : "Don't have an account? "}
                        <Box
                            component="span"
                            onClick={(e) => setIsSignUp(!isSignUp)}
                            sx={{
                                color: "#D83C9E",
                                fontWeight: 600,
                                cursor: "pointer",
                                "&:hover": {
                                    color: "#713B83",
                                    textDecoration: "underline",
                                },
                            }}
                        >
                            {(isSignUp) ? "Login" : "Sign Up"}
                        </Box>
                    </Typography>
                </Box>
            </Paper >
        </Box >
    )
}





// "use client";

// import { Padding } from "@mui/icons-material";
// import { Box, Paper, Typography, TextField, Button } from "@mui/material";
// import { useState } from "react";

// export default function LoginForm() {

//     const [email, setEmail] = useState<string>("")
//     const [pass, setPass] = useState<string>("")

//     return (

//         <Box
//             component="main"
//             sx={{
//                 minHeight: "100vh",
//                 width: "100%",
//                 backgroundColor: "#F8F3FA",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 padding: 3,
//             }
//             }
//         >
//             <Paper
//                 elevation={0}
//                 sx={{
//                     width: "100%",
//                     maxWidth: "520px",
//                     padding: { xs: 3, sm: 5 },
//                     borderRadius: "24px",
//                     backgroundColor: "#FFFFFF",
//                 }}
//             >
//                 <Box sx={{ textAlign: "center", mb: 4 }}>
//                     <Typography variant="h4" fontWeight={700} color="#321B3F">
//                         Welcome back!
//                     </Typography>

//                     <Typography color="#713B83" mt={1}>
//                         Sign in to your FlowDesk account
//                     </Typography>
//                 </Box>

//                 <Box sx={{
//                     Padding: 2,
//                     borderRadius: "10px",
//                     backgroundColor: "gray",
//                     display: "flex",
//                     flexWrap: "wrap",
//                     columnGap: "10px"
//                 }}>
//                     <TextField
//                         id="email"
//                         label="Email Address"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         type="email"
//                         fullWidth
//                     />
//                     <TextField
//                         id="pass"
//                         label="Password"
//                         value={pass}
//                         onChange={(e) => setPass(e.target.value)}
//                         type="password"
//                         fullWidth

//                     />
//                 </Box>
//                 <Button variant="text" color="primary">
//                     Sign-Up
//                 </Button>
//             </Paper >
//         </Box >
//     )
// }
