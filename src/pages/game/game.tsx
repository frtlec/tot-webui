import { useEffect, useState } from 'react';
import { getOptionsByQuestionId, optionPool, type Option } from '../../fakedata';
import { useNavigate, useParams } from 'react-router-dom';
import { IconButton, useMediaQuery, useTheme } from '@mui/material';
import { ArrowBackIosRounded } from '@mui/icons-material';
import { useUI } from '@/store/UIContext';

const Game = () => {
    const { darkMode, resetTab } = useUI();
    const { questionId } = useParams<{ questionId: string }>();
    const qId = Number(questionId);
    const navigate = useNavigate();
    const [options, setOptions] = useState<Option[]>([]);
    const [currentPair, setCurrentPair] = useState<[Option, Option | null] | null>(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md")); 

    useEffect(() => {
        resetTab();
        const opts = getOptionsByQuestionId(qId);
        if (opts) {
            setOptions(opts);
            setCurrentPair(getRandomPair(opts));
        }
    }, [qId]);

    const handleSelect = (selected: Option, idx: number) => {
        if (!currentPair) return;

        const [left, right] = currentPair;
        const selectedIdx = idx;
        const otherIdx = selectedIdx === 0 ? 1 : 0;

        const otherOption = currentPair[otherIdx];
        if (!otherOption) return; 

        const remaining = options.filter(o => o.id !== otherOption.id);

        // Eğer tek seçenek kaldıysa oyun biter
        if (remaining.length === 1) {
            if (!currentPair[selectedIdx]) return; // seçilen null ise çık
            setCurrentPair([currentPair[selectedIdx], null]);
            setOptions([]);
            return;
        }

        const nextOption = getRandomOption(
            remaining.filter(o => o.id !== currentPair[selectedIdx]?.id)
        );

        if (selectedIdx === 0) {
            setCurrentPair([currentPair[0], nextOption]);
        } else {
            setCurrentPair([nextOption, currentPair[1]]);
        }

        setOptions(remaining);
    };

    const bgMain = darkMode ? 'text-gray-100' : ' text-white-900';
    const btnLeft = darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700';
    const btnRight = darkMode ? 'bg-orange-600 hover:bg-orange-700' : 'bg-orange-600 hover:bg-orange-700';

    // 💥 Oyun bitti ekranı
    const isGameOver = currentPair && currentPair[1] === null;

    if (!currentPair)
        return (
            <div className={`flex items-center justify-center h-screen ${bgMain}`}>
                Yükleniyor...
            </div>
        );

    if (isGameOver) {
        const winner = currentPair[0];
        return (
            <div className={`flex flex-col items-center justify-center h-screen ${bgMain}`}>
                <p className="text-2xl md:text-3xl font-semibold mb-8">{winner?.text} seçiminiz!</p>
                <div className="flex gap-4">
                    <button
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md"
                        onClick={() => {
                            const opts = getOptionsByQuestionId(qId);
                            setOptions(opts);
                            setCurrentPair(getRandomPair(opts));
                        }}
                    >
                        Baştan Başla
                    </button>
                    <button
                        className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-md"
                        onClick={() => navigate('/')}
                    >
                        Kapat
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={`flex flex-col ${bgMain}`} style={{ height: 'calc(100vh - 100px)' }}>
            {!isMobile && (
                <div className='pt-5'>
                    <IconButton onClick={() => navigate(`/`)}>
                        <ArrowBackIosRounded />
                    </IconButton>
                </div>
            )}

            <div className="flex-1 flex items-center justify-center sm:p-1 md:p-1 lg:p-1">
                <h4 className="text-1xl md:text-3xl md:font-bold leading-snug">
                    {optionPool.find(q => q.questionId === qId)?.text}
                </h4>
            </div>

            <div className="flex-9 flex sm:p-1 md:p-1 lg:p-10">
                {currentPair.map((option, idx) => {
                    if (!option) return null;
                    return (
                        <button
                            key={option.id}
                            className={`flex-1 text-2xl md:text-3xl font-semibold text-white
                 ${idx === 0 ? btnLeft : btnRight}
                 flex items-center justify-center cursor-pointer`}
                            onClick={() => handleSelect(option, idx)}
                        >
                            {option.text}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Game;

// 🔀 Yardımcı fonksiyonlar
function getRandomPair(options: Option[]): [Option, Option | null] {
    const shuffled = [...options].sort(() => 0.5 - Math.random());
    return [shuffled[0], shuffled[1] || null];
}

function getRandomOption(options: Option[]): Option {
    return options[Math.floor(Math.random() * options.length)];
}
