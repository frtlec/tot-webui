import { Box, List, ListItem, ListItemButton, ListItemText, Typography } from "@mui/material";

const categories = [
  "Teknoloji",
  "Sağlık",
  "Spor",
  "Eğlence",
  "Bilim",
  "Sanat",
];

const CategoryList: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Kategoriler
      </Typography>
      <List>
        {categories.map((category, idx) => (
          <ListItem key={idx} disablePadding>
            <ListItemButton>
              <ListItemText primary={category} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default CategoryList;