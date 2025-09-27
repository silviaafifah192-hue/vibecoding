
import React from 'react';

export const AvatarCustomizer: React.FC = () => {
    return (
        <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-background-dark dark:text-background-light mb-6">Your Avatar</h2>
            <div className="rounded-xl bg-white dark:bg-background-dark/50 p-6 shadow-sm border border-primary/10 flex flex-col items-center">
                <div className="w-48 h-48 bg-primary/10 rounded-full mb-6 flex items-center justify-center">
                    <img alt="Cute animated character" className="w-40 h-40 animate-bounce" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASeFN3XW3H-9MHQY9XCaqVIKAD9ZZ3fDnVO9fv8-yWGYmZiRW_P3fGzhbAgaN3-mIj-J5ndMsoDCQmoPjhOQzMZOvKfnjS54yj45XyeFs-rPLEKAZIYQO5vp5pu4kAv_wQxXE6kJwXXQ9b1CviKQIWk8NfmP_1AZDByGCQJ35jF28yzZhdthecaMC-HubFdSb_5lw1jqimRyo5sTkIrFdt0R7RIRuEjg-bPPi6CZWzbxK0hiC94jNgz1hjlDIGMkrthsKfTY22Lno"/>
                </div>
                <h3 className="text-lg font-bold text-background-dark dark:text-background-light">CosmoCat</h3>
                <p className="text-sm text-background-dark/70 dark:text-background-light/70 mb-6">Your trusty study companion</p>
                <h4 className="text-md font-semibold text-background-dark dark:text-background-light mb-4">Choose Your Character</h4>
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <button className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary p-1 transition-transform transform hover:scale-110">
                        <img alt="CosmoCat" className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYJwVIGcsFSaSHy4XgSaMe0b0iJiYRLgNd6xiPF6UDd2JjZi9frvw8vbsezJrbf0j_NBunHvLCLU9V86IMl_NSFUnU4-DgwhR9PczNjGBq1PNjPhcavjl9VD9YGE0GstFVERfjhWJ4jyIPKcLPxjJpFjSuNpvUGLJhmxVpHiHEgs3OzN7W3w8vUFqv8bqBD5Uales2HZSljocvW7rej7ULDUan1LVYebmFjJTRizVetR25DT8o0KYOfNklfYzJxmz4GsV7Kpcjj5c"/>
                    </button>
                    <button className="w-16 h-16 rounded-full bg-background-light dark:bg-background-dark p-1 transition-transform transform hover:scale-110">
                        <img alt="AstroPanda" className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAnM3PbAvMRHSRZkwx-_fWYM99YmPsXB85qOYKnfofqeZrB3KPodobyLiCHQ4hFjgS1yGlppLgh0clDCDHurPSSnPlEt12NpB1Uh3NEbUu2gXu-TXXNRCOHKJqTWQiOyO1r75t6LXYOhsxYisV2P34ib_RLWIqUXYUorzHQlpvIP0y69mhjvx4s10bFnUw3Qu9IygRxMBAuPNghu89e1UNtVuWAEKBn-H5YxlkpdDarZq6U7_rBoAnm0M-uUm-q7njTxm8FCpYpd0"/>
                    </button>
                    <button className="w-16 h-16 rounded-full bg-background-light dark:bg-background-dark p-1 transition-transform transform hover:scale-110">
                        <img alt="StellarDog" className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClLihXVUfskEsv-qWhopOPspnvjg_-ZWuz_wb0ybePbumDv3OYLyqFkRFYr5htL2CURvAAotLbvY5Pi3fOYXYcFfvqiKBYKEx9UGIxlJggtodk9pBmbMEu02cLmtUL6xLAQuqn4zi9QuunHeDNGaNg1KxujAi38UA1tzaDzMrimZoP7bwOILcFA2JsbRWcWuzC_oENRKIpn0p5g89UUlUQ4AFurRgzjZ5b2ztVZB9Ts04eQl9_1BshqaYBAUqUnVOjqFrztqedlVs"/>
                    </button>
                </div>
                <h4 className="text-md font-semibold text-background-dark dark:text-background-light mb-4">Customize Color</h4>
                <div className="flex justify-center gap-4">
                    <button className="w-8 h-8 rounded-full bg-[#bf8cf2] border-2 border-primary transition-transform transform hover:scale-110"></button>
                    <button className="w-8 h-8 rounded-full bg-[#f28c8c] border-2 border-transparent hover:border-primary transition-all"></button>
                    <button className="w-8 h-8 rounded-full bg-[#8cf2a5] border-2 border-transparent hover:border-primary transition-all"></button>
                    <button className="w-8 h-8 rounded-full bg-[#8cb5f2] border-2 border-transparent hover:border-primary transition-all"></button>
                </div>
            </div>
        </div>
    );
};
