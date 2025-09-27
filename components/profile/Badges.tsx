
import React from 'react';

export const Badges: React.FC = () => {
    return (
        <>
            <h2 className="mt-12 text-2xl font-bold text-background-dark dark:text-background-light">Badges</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                <div className="flex flex-col items-center gap-3 text-center">
                    <div className="w-32 h-32 rounded-xl bg-cover bg-center shadow-lg" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuB7fziWEJS1rWKQI08pRt1MWdA8Ds2Ri3gDfnK0AJik1VBHPMAhVrXKnx9zuJ4NhLR9k2nIWX5IqUP9KxfOJ0WcT34gAMYKz_xMtoPnUoLTetPMARplWq1DVUfg2jtd_WtUz2uyntedpFTslybw8mdYcUAwZC9sE_DFqHEbOMhy54Spqz9CdjZAAFRZMCZh-geEdXf7fDh2QDWtzol3H2VRD3iZjdYjjfLCEi4_uqZEW56bwpYeZCDMO4GMc43v_UCizoNzhHnEqIg")`}}></div>
                    <p className="text-sm font-medium text-background-dark dark:text-background-light">4 Pomodoro Non-Stop</p>
                </div>
                <div className="flex flex-col items-center gap-3 text-center">
                    <div className="w-32 h-32 rounded-xl bg-cover bg-center shadow-lg" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuB4zbQxdM87NMhowhgmv-sKniMNklPddJJqMf8DMJdTSY4rnyaCYf9h29pwIBrUTf7Nn2q3V9MxMIJ02YcOcHBupieLVkhpZw1d68PJ4U7bXv4n9otxQJk9IW-4Bl14cYH44yU80-Ih1NFT20MYQaoOBLV33z5dAL5RiqxV10IqOlwJSnwBmzdH_MPo-pIkSUf5ryz4J-PKFZXKQ3Fa4eGk1Evrt_axQOTE5gnLjAerXio9Yi96ZDQOrh6MR811n0vn8ayOUQqwfKM")`}}></div>
                    <p className="text-sm font-medium text-background-dark dark:text-background-light">100 Questions Answered</p>
                </div>
                <div className="flex flex-col items-center gap-3 text-center">
                    <div className="w-32 h-32 rounded-xl bg-cover bg-center shadow-lg" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDDk1UgWTPBbLFyfgsYtTeUMTWQzTgS0dWJE8yTMy95l8Rb9tPNTuf8hUd-g_pn9Q5WJ7XTW9c-AzfijHDs5UBRRQ8iUTx_69fLmeWWbiPiKAuLd1BlttwmX-y_arkay5Kq9BMLe7CDGu6zmWyHj1sw1dnEEWc_bGc5_qhOO7DKU0DbB2XFh3kJdn4HuUFgcBE5lnv7NZq5z4HzgKDoEmSox0cZ8Mh1s3pXrTDxHs_K1LblykBykqWY5xIwJBfX4iGk6hCDAlNwak0")`}}></div>
                    <p className="text-sm font-medium text-background-dark dark:text-background-light">Study Group Leader</p>
                </div>
            </div>
        </>
    );
};
