// ProfileComponent.tsx
import { Box, Typography, Avatar, Button } from "@mui/material";

const ProfileComponent: React.FC = () => {
  // Örnek kullanıcı verisi
  const user = {
    name: "Zafer Krk",
    email: "zafer@example.com",
    avatarUrl: "https://i.pravatar.cc/150?img=3", // örnek avatar
  };

  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Avatar
        src={user.avatarUrl}
        sx={{ width: 100, height: 100, mb: 2 }}
      />
      <Typography variant="h6">{user.name}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {user.email}
      </Typography>
      <Button variant="contained" color="primary">
        Profili Düzenle
      </Button>
    </Box>
  );
};

export default ProfileComponent;
