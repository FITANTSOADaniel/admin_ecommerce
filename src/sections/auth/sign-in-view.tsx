import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import CircularProgress from '@mui/material/CircularProgress';

import { useRouter } from 'src/routes/hooks';

import { auth } from 'src/firebase/firebase_config';

import { Iconify } from 'src/components/iconify';

export function SignInView() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("dani@example.com");
  const [password, setPassword] = useState("password");
  const [loading, setLoading] = useState(false);

  // States pour la gestion des erreurs
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [generalError, setGeneralError] = useState("");

  const handleSignIn = async (e: any) => {
    e.preventDefault();

    // Réinitialiser les erreurs
    setEmailError("");
    setPasswordError("");
    setGeneralError("");

    let hasError = false;

    // Vérification simple côté client
    if (!email) {
      setEmailError("L'email est requis");
      hasError = true;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Format d'email invalide");
      hasError = true;
    }

    if (!password) {
      setPasswordError("Le mot de passe est requis");
      hasError = true;
    } else if (password.length < 6) {
      setPasswordError("Le mot de passe doit contenir au moins 6 caractères");
      hasError = true;
    }

    if (hasError) return;

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/home');
      setLoading(false);
    } catch (error: any) {
      const code = error.code;

      switch (code) {
        case "auth/invalid-email":
          setEmailError("Format d'email invalide");
          break;
        case "auth/user-not-found":
          setEmailError("Aucun utilisateur trouvé avec cet email");
          break;
        case "auth/wrong-password":
          setPasswordError("Mot de passe incorrect");
          break;
        case "auth/too-many-requests":
          setGeneralError("Trop de tentatives de connexion. Veuillez réessayer plus tard.");
          break;
        case "auth/user-disabled":
          setGeneralError("Ce compte a été désactivé.");
          break;
        case "auth/network-request-failed":
          setGeneralError("Problème de connexion réseau. Veuillez vérifier votre connexion.");
          break;
        default:
          setGeneralError("Une erreur inattendue s'est produite. Veuillez réessayer.");
      }
      setLoading(false);
      console.error('Erreur de connexion:', error);
    }
  };

  const renderForm = (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-end',
        flexDirection: 'column',
      }}
    >
      {generalError && (
        <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
          {generalError}
        </Alert>
      )}

      <TextField
        value={email}
        onChange={e => setEmail(e.target.value)}
        fullWidth
        name="email"
        label="Adresse email"
        placeholder="Votre email"
        error={!!emailError}
        helperText={emailError}
        sx={{ mb: 6 }}
        slotProps={{
          inputLabel: { shrink: true },
        }}
      />

      <TextField
        value={password}
        onChange={e => setPassword(e.target.value)}
        fullWidth
        name="password"
        label="Mot de passe"
        placeholder="Votre mot de passe"
        type={showPassword ? 'text' : 'password'}
        error={!!passwordError}
        helperText={passwordError}
        slotProps={{
          inputLabel: { shrink: true },
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  <Iconify icon={showPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
        sx={{ mb: 6 }}
      />

      <Button
        fullWidth
        size="large"
        color="inherit"
        variant="contained"
        onClick={handleSignIn}
      >
        {loading ?<CircularProgress size="30px" color="inherit"/>: "Se connecter"}
      </Button>
    </Box>
  );

  return (
    <>
      <Box
        sx={{
          gap: 1.5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          mb: 5,
        }}
      >
        <Typography variant="h5">Connexion</Typography>
      </Box>
      {renderForm}
    </>
  );
}