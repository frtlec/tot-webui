import { getTrendingQuestions } from "@/fakedata";
import { Autocomplete, Box, TextField } from "@mui/material";

const trendingQuestions = getTrendingQuestions();
const Search = () => {

    return ( <Autocomplete
            disablePortal
            options={trendingQuestions}
            renderInput={(params) => <TextField {...params} label="Ara" />}
            sx={{ mb: 2 }}
        />);
}


export default Search;