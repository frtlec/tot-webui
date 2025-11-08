import { Link, useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { getTrendingQuestions } from '@/fakedata';
import { TrendingUp } from '@mui/icons-material';
import { useUI } from '@/store/UIContext';

const trendingQuestions = getTrendingQuestions(10);
const TrendingList = () => {
  const navigate = useNavigate();
  const { darkMode, resetTab } = useUI();
  const handleSelectQuestion = (questionId: number) => {
    // game sayfasına yönlendir, questionId parametre olarak
    navigate(`/game/${questionId}`);
    resetTab();
  };

  return (
    <Box sx={{ mt: 2, overflowY: 'auto', maxHeight: 'calc(100vh - 250px)' }}>
      <h2 className="text-2xl font-bold mb-6 mt-6">Trend  <TrendingUp /></h2>
      {trendingQuestions.map((trend, idx) => (
        <Box
          key={idx}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            p: 1,
            borderRadius: 2,
            cursor: 'pointer',
            bgcolor: 'transparent',
            '&:hover': {
              bgcolor: darkMode ? 'grey.700' : 'grey.100',
            },
          }}
          onClick={() => handleSelectQuestion(trend.id)} // tıklamada yönlendirme
        >
          <Box
            component="img"
            src={trend.image}
            alt={trend.text}
            sx={{ width: 24, height: 24, borderRadius: '50%' }}
          />
          <Typography variant="body2">{trend.text}</Typography>
        </Box>
      ))}
    </Box>
  );
};

export default TrendingList;