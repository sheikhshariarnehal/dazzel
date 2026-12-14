const D = window.DATA || {};
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

/* icons */
const I = {
  search:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
  cart:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>',
  basket:"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M3.86428 16.455C3.00628 13.023 2.57728 11.308 3.47828 10.154C4.37928 9 6.14828 9 9.68528 9H14.3153C17.8533 9 19.6213 9 20.5223 10.154C21.4233 11.308 20.9943 13.024 20.1363 16.455C19.5903 18.638 19.3183 19.729 18.5043 20.365C17.6903 21 16.5653 21 14.3153 21H9.68528C7.43528 21 6.31028 21 5.49628 20.365C4.68228 19.729 4.40928 18.638 3.86428 16.455Z\" stroke=\"currentColor\" stroke-width=\"1.2\"></path><path d=\"M19.5 9.5L18.79 6.895C18.516 5.89 18.379 5.388 18.098 5.009C17.8178 4.63246 17.4373 4.3424 17 4.172C16.56 4 16.04 4 15 4M4.5 9.5L5.21 6.895C5.484 5.89 5.621 5.388 5.902 5.009C6.18218 4.63246 6.56269 4.3424 7 4.172C7.44 4 7.96 4 9 4\" stroke=\"currentColor\" stroke-width=\"1.2\"></path><path d=\"M9 4C9 3.73478 9.10536 3.48043 9.29289 3.29289C9.48043 3.10536 9.73478 3 10 3H14C14.2652 3 14.5196 3.10536 14.7071 3.29289C14.8946 3.48043 15 3.73478 15 4C15 4.26522 14.8946 4.51957 14.7071 4.70711C14.5196 4.89464 14.2652 5 14 5H10C9.73478 5 9.48043 4.89464 9.29289 4.70711C9.10536 4.51957 9 4.26522 9 4Z\" stroke=\"currentColor\" stroke-width=\"1.2\"></path><path d=\"M8 13V17V13ZM16 13V17V13ZM12 13V17V13Z\" fill=\"currentColor\"></path><path d=\"M8 13V17M16 13V17M12 13V17\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>",
  sun:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  pin:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.8"/></svg>',
  phone:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9Z"/></svg>',
  chevD:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  chevR:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  heart:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8Z"/></svg>',
  compare:"<svg width=\"12\" height=\"12\" viewBox=\"0 0 12 12\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M6.85823 3.6408C6.92862 3.71121 7.02408 3.75076 7.12363 3.75076C7.22317 3.75076 7.31863 3.71121 7.38902 3.6408C7.45941 3.57039 7.49895 3.47489 7.49895 3.37532C7.49895 3.27575 7.45941 3.18025 7.38902 3.10985L6.52912 2.25042H7.87332C8.3704 2.25042 8.84713 2.44795 9.19861 2.79955C9.5501 3.15115 9.74757 3.62802 9.74757 4.12525V7.49994C9.1841 7.50078 8.64147 7.71315 8.22705 8.09504C7.81263 8.47693 7.55661 9.00052 7.50964 9.5622C7.46267 10.1239 7.62818 10.6827 7.97342 11.1282C8.31866 11.5736 8.81847 11.8732 9.37397 11.9677C9.92946 12.0622 10.5002 11.9446 10.9732 11.6383C11.4462 11.332 11.787 10.8592 11.9282 10.3136C12.0694 9.76794 12.0008 9.18913 11.7358 8.69171C11.4708 8.19428 11.0288 7.81447 10.4973 7.62743V4.12525C10.4973 3.42912 10.2208 2.76151 9.72873 2.26927C9.23665 1.77703 8.56924 1.50049 7.87332 1.50049H6.52912L7.38902 0.641073C7.42387 0.60621 7.45152 0.564822 7.47038 0.519271C7.48924 0.473721 7.49895 0.4249 7.49895 0.375597C7.49895 0.326294 7.48924 0.277473 7.47038 0.231923C7.45152 0.186372 7.42387 0.144984 7.38902 0.110121C7.35417 0.0752586 7.31279 0.0476041 7.26726 0.0287365C7.22172 0.0098689 7.17291 0.000157849 7.12363 0.000157849C7.07434 0.000157849 7.02553 0.0098689 6.98 0.0287365C6.93446 0.0476041 6.89309 0.0752586 6.85823 0.110121L5.35884 1.60998C5.32393 1.64481 5.29623 1.68619 5.27734 1.73175C5.25844 1.7773 5.24871 1.82614 5.24871 1.87546C5.24871 1.92478 5.25844 1.97362 5.27734 2.01917C5.29623 2.06473 5.32393 2.1061 5.35884 2.14093L6.85823 3.6408ZM11.247 9.74973C11.247 10.1475 11.089 10.529 10.8078 10.8103C10.5266 11.0916 10.1452 11.2496 9.74757 11.2496C9.3499 11.2496 8.96853 11.0916 8.68734 10.8103C8.40614 10.529 8.24817 10.1475 8.24817 9.74973C8.24817 9.35195 8.40614 8.97045 8.68734 8.68917C8.96853 8.40789 9.3499 8.24987 9.74757 8.24987C10.1452 8.24987 10.5266 8.40789 10.8078 8.68917C11.089 8.97045 11.247 9.35195 11.247 9.74973ZM4.49969 2.25042C4.49969 2.84711 4.26273 3.41935 3.84094 3.84127C3.41915 4.26319 2.84709 4.50022 2.25059 4.50022V7.87491C2.25059 8.37214 2.44806 8.84901 2.79955 9.20061C3.15104 9.55221 3.62776 9.74973 4.12484 9.74973H5.46904L4.60914 8.89031C4.57429 8.85545 4.54664 8.81406 4.52778 8.76851C4.50892 8.72296 4.49921 8.67414 4.49921 8.62484C4.49921 8.57553 4.50892 8.52671 4.52778 8.48116C4.54664 8.43561 4.57429 8.39423 4.60914 8.35936C4.64399 8.3245 4.68537 8.29684 4.7309 8.27798C4.77644 8.25911 4.82525 8.2494 4.87453 8.2494C4.92382 8.2494 4.97263 8.25911 5.01816 8.27798C5.0637 8.29684 5.10508 8.3245 5.13993 8.35936L6.63932 9.85922C6.67423 9.89406 6.70193 9.93543 6.72082 9.98099C6.73972 10.0265 6.74945 10.0754 6.74945 10.1247C6.74945 10.174 6.73972 10.2229 6.72082 10.2684C6.70193 10.314 6.67423 10.3553 6.63932 10.3902L5.13993 11.89C5.06954 11.9604 4.97408 12 4.87453 12C4.77499 12 4.67953 11.9604 4.60914 11.89C4.53875 11.8196 4.49921 11.7241 4.49921 11.6246C4.49921 11.525 4.53875 11.4295 4.60914 11.3591L5.46904 10.4997H4.12484C3.42892 10.4997 2.76151 10.2231 2.26943 9.73089C1.77735 9.23865 1.5009 8.57104 1.5009 7.87491V4.37273C1.11191 4.23537 0.768173 3.99367 0.507251 3.67407C0.246329 3.35447 0.0782707 2.96926 0.0214483 2.56055C-0.0353742 2.15185 0.0212268 1.73539 0.185064 1.35669C0.3489 0.977996 0.613666 0.651648 0.950415 0.413324C1.28716 0.175 1.68293 0.0338738 2.09446 0.0053748C2.50598 -0.0231242 2.91742 0.0621008 3.28378 0.251733C3.65015 0.441364 3.95735 0.728103 4.17179 1.0806C4.38623 1.4331 4.49966 1.83779 4.49969 2.25042ZM3.74999 2.25042C3.74999 1.85264 3.59202 1.47114 3.31083 1.18986C3.02963 0.908583 2.64826 0.750562 2.25059 0.750562C1.85293 0.750562 1.47155 0.908583 1.19036 1.18986C0.909169 1.47114 0.751198 1.85264 0.751198 2.25042C0.751198 2.64821 0.909169 3.02971 1.19036 3.31099C1.47155 3.59227 1.85293 3.75029 2.25059 3.75029C2.64826 3.75029 3.02963 3.59227 3.31083 3.31099C3.59202 3.02971 3.74999 2.64821 3.74999 2.25042Z\" fill=\"#101518\"></path></svg>",
  eye:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  menu:'<svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="#222" stroke-width="1.6" stroke-linecap="round"><path d="M6 0.5H15.2M0.5 6.9H15.2M0.5 13.3H9.7"/></svg>',
  x:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
  grid:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  home:'<svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8 4.4 9.4l1.7 1.5V21h11.8v-10.1l1.7-1.5Z"/></svg>',
  gift:'<svg width="23" height="23" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1" fill="#f5a623"/><rect x="4.5" y="12" width="15" height="9" rx="1" fill="#d92323"/><rect x="11" y="8" width="2" height="13" fill="#f5a623"/><path d="M12 8c-2.8 0-4.5-1.1-4.5-2.6C7.5 3.9 9 3 10.2 3.6 11.4 4.2 12 6 12 8Zm0 0c2.8 0 4.5-1.1 4.5-2.6C16.5 3.9 15 3 13.8 3.6 12.6 4.2 12 6 12 8Z" fill="#f5a623"/></svg>',
  bag:'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 8h14l-1.2 12a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
  arrowR:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>',
  cal:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  mail:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#747474" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  map:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2ZM9 4v14M15 6v14"/></svg>',
  play:'<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5Z"/></svg>',
  shield:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3 5 5.8v5.4c0 4.6 3 7.9 7 9.8 4-1.9 7-5.2 7-9.8V5.8Z"/><path d="M12 8v6M9 11h6"/></svg>',
  rocket:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 15c5-4 6.5-8.5 6.5-11.5C15.5 3.5 11 5 7 10L4 8c0 4 1 6.5 1 6.5L2 21l6.5-3S11 19 15 18l-2-3Z"/><circle cx="14.5" cy="9.5" r="1.6"/><path d="M9 15c-1.8.6-3 2-3.6 4.4C8 18.8 9.4 17.6 10 16"/></svg>',
  cardic:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19"/></svg>',
  swap:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8h11l-3-3M17 16H6l3 3"/></svg>',
  tagic:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9Z"/><circle cx="8" cy="8" r="1.6"/></svg>',
  fb:'<svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M15.9855 12.141H13.7655V19.476H17.8455C18.0598 19.4766 18.2721 19.4348 18.4702 19.3531C18.6683 19.2714 18.8482 19.1513 18.9998 18.9998C19.1513 18.8482 19.2714 18.6683 19.3531 18.4702C19.4348 18.2721 19.4766 18.0598 19.476 17.8455V3.1605C19.4762 2.94632 19.4342 2.73421 19.3523 2.5363C19.2704 2.33839 19.1503 2.15857 18.9989 2.00712C18.8474 1.85568 18.6676 1.73558 18.4697 1.65371C18.2718 1.57184 18.0597 1.5298 17.8455 1.53H3.1605C2.72843 1.53119 2.3144 1.70335 2.00887 2.00887C1.70335 2.3144 1.53119 2.72843 1.53 3.1605V17.8455C1.53119 18.2776 1.70335 18.6916 2.00887 18.9971C2.3144 19.3026 2.72843 19.4748 3.1605 19.476H11.3205V12.141H8.8755V9.696H11.3205V8.382C11.3205 5.892 12.5325 4.797 14.6055 4.797C15.576 4.797 16.098 4.8675 16.3455 4.902L16.3605 4.9035V7.2435H14.9505C14.2395 7.2435 13.9035 7.548 13.8015 8.1615C13.777 8.32131 13.7655 8.48283 13.767 8.6445V9.69H16.332L15.9825 12.135L15.9855 12.141Z" fill="#E9CCAE"></path></svg>',
  ig:'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.75 13.75C10.8109 13.75 11.8283 13.3286 12.5784 12.5784C13.3286 11.8283 13.75 10.8109 13.75 9.75C13.75 8.68913 13.3286 7.67172 12.5784 6.92157C11.8283 6.17143 10.8109 5.75 9.75 5.75C8.68913 5.75 7.67172 6.17143 6.92157 6.92157C6.17143 7.67172 5.75 8.68913 5.75 9.75C5.75 10.8109 6.17143 11.8283 6.92157 12.5784C7.67172 13.3286 8.68913 13.75 9.75 13.75Z" stroke="#E9CCAE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M0.75 13.75V5.75C0.75 4.42392 1.27678 3.15215 2.21447 2.21447C3.15215 1.27678 4.42392 0.75 5.75 0.75H13.75C15.0761 0.75 16.3479 1.27678 17.2855 2.21447C18.2232 3.15215 18.75 4.42392 18.75 5.75V13.75C18.75 15.0761 18.2232 16.3479 17.2855 17.2855C16.3479 18.2232 15.0761 18.75 13.75 18.75H5.75C4.42392 18.75 3.15215 18.2232 2.21447 17.2855C1.27678 16.3479 0.75 15.0761 0.75 13.75Z" stroke="#E9CCAE" stroke-width="1.5"></path><path d="M15.25 4.25905L15.26 4.24805" stroke="#E9CCAE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
  in:'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.75 5.375V5.875M0.75 7.15C0.75 4.91 0.75 3.79 1.186 2.934C1.56949 2.18139 2.18139 1.56949 2.934 1.186C3.79 0.75 4.91 0.75 7.15 0.75H12.35C14.59 0.75 15.71 0.75 16.566 1.186C17.3186 1.56949 17.9305 2.18139 18.314 2.934C18.75 3.79 18.75 4.91 18.75 7.15V12.35C18.75 14.59 18.75 15.71 18.314 16.566C17.9305 17.3186 17.3186 17.9305 16.566 18.314C15.71 18.75 14.59 18.75 12.35 18.75H7.15C4.91 18.75 3.79 18.75 2.934 18.314C2.18139 17.9305 1.56949 17.3186 1.186 16.566C0.75 15.71 0.75 14.59 0.75 12.35V7.15Z" stroke="#E9CCAE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5.75 14.125V8.5M9.75 14.125V11.25M9.75 11.25V8.5M9.75 11.25C9.75 9.962 10.972 9.25 12.15 9.25C13.75 9.25 13.75 10.625 13.75 12.125V14.125" stroke="#E9CCAE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
  yt:'<svg width="22" height="19" viewBox="0 0 22 19" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.75 17.75C12.56 17.75 14.295 17.571 15.903 17.243C17.913 16.833 18.917 16.629 19.833 15.451C20.75 14.272 20.75 12.919 20.75 10.213V8.28704C20.75 5.58104 20.75 4.22704 19.833 3.04904C18.917 1.87104 17.913 1.66604 15.903 1.25704C14.2065 0.916995 12.4803 0.747153 10.75 0.750036C8.94 0.750036 7.205 0.929036 5.597 1.25704C3.587 1.66704 2.583 1.87104 1.667 3.04904C0.75 4.22804 0.75 5.58104 0.75 8.28704V10.213C0.75 12.919 0.75 14.273 1.667 15.451C2.583 16.629 3.587 16.834 5.597 17.243C7.205 17.571 8.94 17.75 10.75 17.75Z" stroke="#E9CCAE" stroke-width="1.5"></path><path d="M14.712 9.5628C14.564 10.1688 13.774 10.6028 12.195 11.4738C10.477 12.4208 9.618 12.8938 8.923 12.7108C8.69139 12.651 8.47501 12.543 8.288 12.3938C7.75 11.9588 7.75 11.0558 7.75 9.2498C7.75 7.4438 7.75 6.5408 8.288 6.1058C8.47 5.9588 8.688 5.8498 8.923 5.7888C9.618 5.6058 10.477 6.0788 12.195 7.0258C13.775 7.8958 14.564 8.3308 14.712 8.9368C14.762 9.1428 14.762 9.3568 14.712 9.5628Z" stroke="#E9CCAE" stroke-width="1.5" stroke-linecap="round"></path></svg>'
};

const TAKA_BIG = "<svg width=\"12\" height=\"14\" viewBox=\"0 0 12 14\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M1.05292 0.00767491C0.539583 -0.0591029 0.0729167 0.317281 0.0116667 0.848469C-0.0495833 1.37966 0.309167 1.86835 0.819583 1.93513L1.05 1.96548C1.51667 2.02619 1.86667 2.439 1.86667 2.93072V3.88686H0.7C0.312083 3.88686 0 4.21164 0 4.61535C0 5.01905 0.312083 5.34383 0.7 5.34383H1.86667V10.6861C1.86667 12.2948 3.12083 13.6 4.66667 13.6H5.6C8.69167 13.6 11.2 10.9896 11.2 7.77212V6.8008C11.2 5.19206 9.94583 3.88686 8.4 3.88686H7.93333C7.41708 3.88686 7 4.32092 7 4.85817C7 5.39543 7.41708 5.82949 7.93333 5.82949H8.4C8.91625 5.82949 9.33333 6.26354 9.33333 6.8008V7.77212C9.33333 9.91811 7.66208 11.6574 5.6 11.6574H4.66667C4.15042 11.6574 3.73333 11.2233 3.73333 10.6861V5.34383H4.9C5.28792 5.34383 5.6 5.01905 5.6 4.61535C5.6 4.21164 5.28792 3.88686 4.9 3.88686H3.73333V2.93072C3.73625 1.45858 2.68625 0.217114 1.28333 0.0349929L1.05292 0.00463937V0.00767491Z\" fill=\"#101518\"></path></svg>";
const TAKA_SMALL = "<svg width=\"9\" height=\"10\" viewBox=\"0 0 9 10\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0.789687 0.0055311C0.404687 -0.0425939 0.0546875 0.228656 0.00875003 0.611468C-0.0371875 0.994281 0.231875 1.34647 0.614687 1.39459L0.7875 1.41647C1.1375 1.46022 1.4 1.75772 1.4 2.11209V2.80116H0.525C0.234062 2.80116 0 3.03522 0 3.32616C0 3.61709 0.234062 3.85116 0.525 3.85116H1.4V7.70116C1.4 8.86053 2.34063 9.80116 3.5 9.80116H4.2C6.51875 9.80116 8.4 7.91991 8.4 5.60116V4.90116C8.4 3.74178 7.45937 2.80116 6.3 2.80116H5.95C5.56281 2.80116 5.25 3.11397 5.25 3.50116C5.25 3.88834 5.56281 4.20116 5.95 4.20116H6.3C6.68719 4.20116 7 4.51397 7 4.90116V5.60116C7 7.14772 5.74656 8.40116 4.2 8.40116H3.5C3.11281 8.40116 2.8 8.08834 2.8 7.70116V3.85116H3.675C3.96594 3.85116 4.2 3.61709 4.2 3.32616C4.2 3.03522 3.96594 2.80116 3.675 2.80116H2.8V2.11209C2.80219 1.05116 2.01469 0.156468 0.9625 0.0252185L0.789687 0.00334347V0.0055311Z\" fill=\"#747474\"></path></svg>";
let cartCount = 0;
function toast(msg){
  let t = $('.toast'); if(!t){ t=document.createElement('div'); t.className='toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2200);
}

/* ---------- header / footer ---------- */
const CATS = ['Phones','Tablet','Laptop','Smart Watch','Gadget','Accessories','Sounds','Smart TV','Home Appliance','Monitor'];
function menuRows(extra){
  const catImgs = {};
  (D.categories||[]).forEach(c=>catImgs[c.name]=c.img);
  const rows = [`<button class="menu-row allcat" role="menuitem" data-menu="all"><span class="th">${I.grid}</span>All Category</button>`];
  CATS.forEach(n=>{
    rows.push(`<button class="menu-row" role="menuitem" data-menu="${n}"><span class="th">${catImgs[n]?`<img src="${catImgs[n]}" alt="">`:''}</span>${n}<span class="chev">${I.chevR}</span></button>`);
  });
  const extraItems = extra || [];
  extraItems.forEach(([n,img])=>{
    rows.push(`<button class="menu-row" role="menuitem" data-menu="${n}"><span class="th"><img src="${img}" alt=""></span>${n}<span class="chev">${I.chevR}</span></button>`);
  });
  return rows.join('');
}
const SEARCH_ITEMS = [
  ['Redmi Note 17 Pro Max','52,490','62,990','-17%'],
  ['Redmi Note 15 Pro plus 5G Official','44,649','46,999','-5%'],
  ['Redmi Note 14 Pro Plus 5G Official','54,990','54,999','-0%'],
  ['iPhone 18 Pro Max','181,990','299,990','-39%'],
  ['iPhone 17 Pro Max','149,990','264,990','-43%'],
  ['Redmi Note 15 Pro Plus 5G','39,990','43,990','-9%'],
  ['iPhone 18 Pro','169,990','235,990','-28%'],
  ['iPhone 17 Pro','145,990','239,990','-39%'],
  ['Redmi Note 17 5G Official','40,849','42,999','-5%'],
  ['iPhone 17','111,990','119,990','-7%']
];
function searchPanelHTML(){
  const pool = D.trending||[];
  const items = SEARCH_ITEMS.map((t,i)=>`
    <a class="trend-item" href="#" onclick="return false"><img src="${(pool[i%Math.max(pool.length,1)]||{}).img||''}" alt="${t[0]}">
      <span><p class="nm">${t[0]}</p><span class="pr">৳${t[1]}</span><span class="old">৳${t[2]}</span><span class="pc">${t[3]}</span></span></a>`).join('');
  return `<div class="search-panel"><p class="sp-head">Recent Searches</p><div class="norecent">No recent searches</div><hr><p class="sp-head">Trending Searches</p><ul class="trend-grid">${items}</ul></div>`;
}
function renderHeader(){
  const el = $('#site-header'); if(!el) return;
  const catLinks = CATS.map(n=>`<li><a href="#" onclick="return false">${n}${I.chevD}</a></li>`).join('');
  const extraCats = [
    ['MacBook Case', (D.apple||[])[0]?.img||''],
    ['Earbuds', (D.trending||[]).find(p=>p.name.includes('AirPods 5'))?.img||''],
    ['AirPods', (D.apple||[]).find(p=>p.name.includes('AirPods Pro'))?.img||'']
  ];
  el.innerHTML = `
  <div class="topbar"><div class="wrap">
    <nav><a class="grad" href="/blogs">New Blogs</a><a class="grad" href="/emi-policy">EMI Policy</a></nav>
    <div class="tb-right">
      <a href="tel:09638001122">${I.phone}09638001122</a>
      <a href="/shop-location">${I.pin}Store locations</a>
    </div>
  </div></div>
  <div class="mainbar"><div class="wrap">
    <a class="logo" href="/"><img src="${D.logo}" alt="Dazzle logo"></a>
    <nav class="mainnav">
      <a href="/brands">Brand</a><a href="#" onclick="return false">Online Exclusive</a><a class="offer" href="#" onclick="return false">Offer</a><a href="#" onclick="return false">Pre-Order</a>
    </nav>
    <div class="searchwrap" id="searchwrap">
      <div class="searchbox">${I.search}<input id="site-search" type="text" placeholder="Search for the item" autocomplete="off"></div>
      ${searchPanelHTML()}
    </div>
    <button class="hambtn" id="hambtn" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" onclick="toggleMenu(true)">${I.menu}</button>
    <button class="closebtn" id="closebtn" aria-label="Close menu" aria-expanded="true" onclick="toggleMenu(false)">${I.x}</button>
    <div class="hicons">
      <button class="hbtn userbtn" aria-label="Profile" onclick="toast('Profile coming soon')">${I.user}</button>
      <button class="hbtn" id="cartbtn" aria-label="Cart">${I.basket}<span class="count" id="cartcount"></span></button>
      <span class="mobile-only-icons"><a class="hbtn" href="/shop-location" aria-label="Store locations" style="display:flex">${I.pin}</a></span>
      <button class="hbtn sun" id="themebtn" aria-label="Theme">${I.sun}</button>
    </div>
  </div></div>
  <div class="catbar"><div class="wrap">
    <button class="explore-btn" id="explorebtn">EXPLORE ALL ${I.chevD}</button>
    <nav class="catnav"><ul>${catLinks}</ul></nav>
    <div class="explore-panel" id="explore-panel"></div>
  </div></div>
  <div class="drawer" id="mobile-menu" role="menu" aria-label="Menu">${menuRows(extraCats)}</div>`;
  // interactions
  const header = el.closest('header') || el;
  const toggleDrawer = (force) => {
    const open = force!==undefined ? force : !header.classList.contains('drawer-open');
    header.classList.toggle('drawer-open', open);
    const hb = $('#hambtn'), cb = $('#closebtn');
    if(hb) hb.setAttribute('aria-expanded', String(open));
    if(cb) cb.setAttribute('aria-expanded', String(open));
  };
  window.toggleMenu = toggleDrawer;
  $('#hambtn')?.addEventListener('click', ()=>toggleDrawer(true));
  $('#closebtn')?.addEventListener('click', ()=>toggleDrawer(false));
  // explore mega-menu (categories list + brands of the active category)
  const expBrandsFor = (ci)=>{
    const all = D.brandsPage||[];
    const findB = (n)=>all.find(b=>b.name.toLowerCase()===n.toLowerCase()) || all.find(b=>b.name.toLowerCase().includes(n.toLowerCase()));
    if(ci===0){
      const names=['Apple','Samsung','Xiaomi','Honor','iQOO','OPPO','ASUS','Meizu','Google','Huawei','Infinix','LG'];
      const got = names.map(findB).filter(Boolean);
      if(got.length>=8) return got;
    }
    const withImg = all.filter(b=>b.img);
    const start = (ci*12) % Math.max(withImg.length,1);
    return withImg.slice(start, start+12).concat(withImg.slice(0, Math.max(0, start+12-withImg.length)));
  };
  const expPanel = $('#explore-panel');
  if(expPanel){
    const catImgs = {}; (D.categories||[]).forEach(c=>catImgs[c.name]=c.img);
    expPanel.innerHTML = `<div class="explore-list">${CATS.map((n,i)=>`<button class="explore-item ${i===0?'active':''}" data-ci="${i}"><span class="th">${catImgs[n]?`<img src="${catImgs[n]}" alt="">`:''}</span>${n}</button>`).join('')}</div><div class="explore-brands" id="explore-brands"></div>`;
    const drawBrands = (ci)=>{
      $('#explore-brands').innerHTML = expBrandsFor(ci).map(b=>`<a class="explore-brand" href="/brands"><img src="${b.img}" alt="${b.name}" loading="lazy"><span>${b.name}</span></a>`).join('');
    };
    drawBrands(0);
    $$('.explore-item', expPanel).forEach(b=>{
      const activate = ()=>{ $$('.explore-item',expPanel).forEach(x=>x.classList.toggle('active', x===b)); drawBrands(+b.dataset.ci); };
      b.addEventListener('mouseenter', activate);
      b.addEventListener('click', (e)=>{ e.preventDefault(); activate(); header.classList.remove('explore-open'); toast(b.textContent.trim()); });
    });
  }
  $('#explorebtn')?.addEventListener('click', (e)=>{ e.stopPropagation(); header.classList.toggle('explore-open'); });
  document.addEventListener('click', (e)=>{
    if(!e.target.closest('.catbar')) header.classList.remove('explore-open');
    if(!e.target.closest('.searchwrap')) $('#searchwrap')?.classList.remove('open');
  });
  const sw = $('#searchwrap'), input = $('#site-search');
  input?.addEventListener('focus', ()=>sw.classList.add('open'));
  sw?.querySelector('.searchbox')?.addEventListener('click', ()=>sw.classList.add('open'));
  input?.addEventListener('input', ()=>{
    const q = input.value.trim().toLowerCase();
    $$('.trend-item', sw).forEach(it=>{ it.style.display = (!q || it.textContent.toLowerCase().includes(q)) ? '' : 'none'; });
  });
  $('#cartbtn')?.addEventListener('click', ()=>toast(cartCount ? `Cart: ${cartCount} item${cartCount>1?'s':''}` : 'Your cart is empty'));
  $('#themebtn')?.addEventListener('click', ()=>toast('Theme switching is not available in this clone'));
  $$('.menu-row').forEach(b=>b.addEventListener('click', ()=>{ toggleDrawer(false); header.classList.remove('explore-open'); toast(b.dataset.menu==='all' ? 'All categories' : b.dataset.menu); }));
}

function renderBottomNav(){
  const el = $('#bottomnav'); if(!el) return;
  const path = location.pathname;
  const item = (href,icon,label,key)=>`<a href="${href}" class="${path===key?'on':''}" data-nav="${label}"><span class="bn-ic">${icon}</span>${label}</a>`;
  el.innerHTML =
    item('/','<svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor"><path d="M3 11.5 12 3l9 8.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20Z" opacity=".9"/></svg>','Home','/') +
    item('#',I.gift,'Offer','') +
    `<a href="#" id="bn-category"><span class="bn-ic">${I.grid}</span>Category</a>` +
    item('#','<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 8h14l-1.2 12a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>','Pre-order','') +
    item('#',I.user,'Profile','');
  el.querySelectorAll('a').forEach(a=>{
    if(a.id==='bn-category'){ a.addEventListener('click', e=>{ e.preventDefault(); if(window.toggleMenu) window.toggleMenu(); window.scrollTo({top:0,behavior:'smooth'}); }); }
    else if(a.getAttribute('href')==='#'){ a.addEventListener('click', e=>{ e.preventDefault(); toast(a.dataset.nav+' — coming soon'); }); }
  });
}

function renderFooter(){
  const el = $('#site-footer'); if(!el) return;
  const col = (title, links) => `<div><h3>${title}</h3><ul class="foot-links">${links.map(l=>`<li><a href="${l[1]||'#'}" ${l[1]?'':`onclick="return false"`}>${l[0]}</a></li>`).join('')}</ul></div>`;
  el.innerHTML = `
  <footer class="sitefoot"><img class="foot-shadow" src="${D.footerShadow||''}" alt="Footer Shadow"><div class="foot-inwrap">
  <div class="newsletter"><div class="news-card">
    <h2>SUBSCRIBE TO OUR NEWSLETTER</h2><p>Get all the latest information on Events, Sales and Offers.</p>
    <form class="news-form" id="newsform">${I.mail}<input type="email" id="newsemail" placeholder="Enter your email"><button type="submit">Subscribe</button></form>
  </div></div>
  <div class="foot-dark">
    <div class="foot-brand">
      <a class="flogo-link" href="/"><img class="flogo" src="${D.logo}" alt="Dazzle logo"></a>
      <p>Branch 1: Shop No. 021C &amp; 021D, North Court, Block - B, 4th floor, Jamuna Future Park, Dhaka. Branch 2: Shop No 4A-022B, West Court, Level</p>
      <div class="soc-wrap"><a class="soc" href="#" onclick="return false" aria-label="Facebook">${I.fb}</a><a class="soc" href="#" onclick="return false" aria-label="Instagram">${I.ig}</a><a class="soc" href="#" onclick="return false" aria-label="LinkedIn">${I.in}</a><a class="soc" href="#" onclick="return false" aria-label="YouTube">${I.yt}</a><div class="appdl">Download Our App:<br><img src="${D.googlePlay}" alt="Get it on Google Play"></div></div>
    </div>
    <div class="foot-links-wrap"><div class="foot-grid">
      ${col('Company',[['About Us'],['Career'],['Our Brand','/brands'],['Blogs','/blogs'],['Press Coverage'],['Order Tracking'],['Trade In'],['Product Disclaimer Policy'],['Membership Policy'],['Pre-Order Policy']])}
      ${col('Help Center',[['FAQ'],['Support System'],['Announcement'],['Corporate'],['Feedback'],['Sitemap'],['Affiliate Policy'],['Cookies Policy'],['Data Protection Policy'],['Loyalty Program Policy']])}
      ${col('Terms &amp; Conditions',[['Terms &amp; Conditions'],['Refund Policy'],['Privacy Policy'],['Warranty Policy'],['Exchange Policy'],['Delivery Policy'],['EMI Policy','/emi-policy'],['Cancellation Policy'],['Newsletter']])}
      <div><h3>Branch location</h3>
        <ul class="foot-branch">
          <li><b>Branch 1:</b> Shop No. 021C &amp; 021D, North Court, Block - B, 4th floor, Jamuna Future Park, Dhaka.</li>
          <li><b>Branch 2:</b> Shop No 4A-022B, West Court, Level 4, Block A, Jamuna Future Park, Dhaka.</li>
          <li><b>Branch 3:</b> Shop No - 414 &amp; 429, 4th floor, finlay Square, east nasirabad, chittagong.</li>
        </ul>
        <button class="see-more-btn" type="button" onclick="location.href='/shop-location'">See more</button>
      </div>
    </div></div>
    <div class="copybar"><svg class="copy-arch" width="100%" height="53" viewBox="0 0 1324 53" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M1324 52.1508H975.046C971.67 51.9197 963.5 50.3784 963.5 44C963.5 37.6216 962.77 29.0408 961.695 25.8054C954.698 7.50232 928.396 1.30885 916.12 0.5H408.801C391.307 0.499791 363.225 9.16882 359.082 36.5515V46C359.082 49.1598 358 52.5 350.335 52.5C346.652 52.5 115.244 52.5 0 52.5" stroke="white" stroke-opacity="0.16"></path></svg><span class="copy-text">© 2026 Thanks From Dazzle™ Ltd. | All rights reserved</span></div>
  </div>
  </div></footer>`;
  $('#newsform')?.addEventListener('submit', e=>{
    e.preventDefault();
    const v = $('#newsemail').value.trim();
    toast(v ? 'Subscribed! Welcome to Dazzle offers.' : 'Please enter your email');
    if(v) $('#newsemail').value='';
  });
}

/* ---------- product cards ---------- */
function warrantyBadge(p){
  const laptop = /Laptop|MacBook/i.test(p.name||'');
  if(laptop) return `<div class="warr black"><span class="pl">1</span><span>OFFICIAL<small>WARRANTY</small></span></div>`;
  return `<div class="warr"><span class="pl">+</span><span>dazzleCare+<small>1 YEAR</small></span></div>`;
}
function productCard(p){
  const tba = p.stock==='To Be Announced';
  const titleD = p.titleD || p.name, titleM = p.titleM || p.name;
  return `<div class="pcard">
    <div class="pimg">
      ${p.disc?`<span class="disc">${p.disc}</span>`:''}
      ${p.badge?`<span class="badge">${p.badge}</span>`:''}
      ${/Lenovo IdeaPad Slim 3 15IRH10|HP Victus 15-FA2013DX/.test(p.name)?`<span class="offgold">Official</span>`:''}
      <img class="main" src="${p.img}" alt="${p.name}" loading="lazy">
    </div>
    <div class="prow">
      ${p.status?`<span class="statuspill">${p.status}</span>`:''}
      <span class="prow-icons">
        <button class="iconbtn wish" aria-label="Add to wishlist">${I.heart}</button>
        <button class="iconbtn cmp" aria-label="Compare">${I.compare}</button>
      </span>
    </div>
    <div class="pbody">
      <h3 title="${p.name}"><span class="t-desktop">${titleD}</span><span class="t-mobile">${titleM}</span>${tba?'':` <span class="stock">In Stock</span>`}</h3><div class="card-tip">${p.name}</div>
      ${tba?`<div class="price-row"><span class="tba-pill">To Be Announced</span></div>`:`<div class="price-row"><span class="big">${TAKA_BIG}${p.price}</span>${p.old&&p.old!==p.price?`<span class="old">${TAKA_SMALL}${p.old}</span>`:''}</div>`}
      <div class="cta-row">
        <button class="addcart">${I.basket}${p.cta||'Add to Cart'}</button>
        <button class="eyebtn quick" aria-label="Quick view">${I.eye}</button>
      </div>
    </div>
  </div>`;
}
function bindCards(root){
  $$('.pcard', root).forEach(card=>{
    const p = card._p;
    $('.wish',card)?.addEventListener('click', e=>{ e.currentTarget.classList.toggle('on'); toast(e.currentTarget.classList.contains('on')?'Added to wishlist':'Removed from wishlist'); });
    $('.cmp',card)?.addEventListener('click', e=>{ const b=e.currentTarget; b.classList.toggle('on'); toast(b.classList.contains('on')?'Added to compare':'Removed from compare'); });
    $('.addcart',card)?.addEventListener('click', ()=>{
      cartCount++; const c=$('#cartcount'); if(c){ c.textContent=cartCount; c.style.display='flex'; }
      toast('Added to cart');
    });
    $('.quick',card)?.addEventListener('click', ()=>openQuick(p));
  });
}
function renderCardsInto(container, list){
  container.innerHTML = list.map(p=>productCard(p)).join('');
  $$('.pcard', container).forEach((c,i)=>c._p=list[i]);
  bindCards(container);
}
function openQuick(p){
  if(!p) return;
  let m = $('.modal-bg');
  if(!m){
    m = document.createElement('div'); m.className='modal-bg';
    m.innerHTML = `<div class="modal"><div class="mimg"><img alt=""></div><div class="minfo"></div></div>`;
    document.body.appendChild(m);
    m.addEventListener('click', e=>{ if(e.target===m) m.classList.remove('open'); });
  }
  $('.mimg img',m).src = p.img; $('.mimg img',m).alt = p.name;
  $('.minfo',m).innerHTML = `<h3>${p.name}</h3>
    ${p.price?`<div class="price-row"><span class="big">${TAKA_BIG}${p.price}</span>${p.old?`<span class="old">${TAKA_SMALL}${p.old}</span>`:''}</div>`:''}
    <p style="margin:14px 0;color:#6b7280;font-size:14px;line-height:1.6">${p.stock==='To Be Announced'?'This product has not been announced yet.':'In stock — official warranty available with fast delivery across Bangladesh.'}</p>
    <button class="addcart" style="max-width:220px">${I.basket}Add to Cart</button>`;
  $('.minfo .addcart',m).onclick = ()=>{ cartCount++; const c=$('#cartcount'); if(c){c.textContent=cartCount;c.style.display='flex';} toast('Added to cart'); m.classList.remove('open'); };
  m.classList.add('open');
}

/* ---------- carousels ---------- */
function makeDots(carEl, track){
  const dotsWrap = carEl.querySelector('.dots') || carEl.parentElement.querySelector('.dots');
  if(!dotsWrap) return;
  const scroller = carEl.classList.contains('car') ? carEl : track;
  const perItem = !(carEl.classList.contains('car-cat') || carEl.classList.contains('car-brand'));
  let pages = 0;
  const build = ()=>{
    const w = scroller.clientWidth || 1;
    const total = track.scrollWidth || track.clientWidth || w;
    let np;
    if(perItem){ np = track.children.length; }
    else {
      const first = track.children[0];
      const step = first ? first.offsetWidth + 16 : w;
      const vis = Math.max(1, Math.round(w / Math.max(step,1)));
      const rows = (getComputedStyle(track).gridTemplateRows || '').split(' ').filter(Boolean).length;
      np = rows > 1 ? Math.max(1, Math.ceil(track.children.length / (vis * rows))) : Math.max(1, track.children.length - vis + 1);
    }
    if(np === pages) return;
    pages = np;
    dotsWrap.innerHTML='';
    for(let i=0;i<np;i++){
      const b=document.createElement('button'); b.setAttribute('aria-label','Go to slide '+(i+1));
      if(i===0) b.classList.add('on');
      b.addEventListener('click', ()=>{
        if(perItem){ const c=track.children[i]; if(c) scroller.scrollTo({left:c.offsetLeft, behavior:'smooth'}); }
        else scroller.scrollTo({left:i*w, behavior:'smooth'});
      });
      dotsWrap.appendChild(b);
    }
  };
  const update = ()=>{
    build();
    const w = scroller.clientWidth || 1;
    let idx = Math.round(scroller.scrollLeft / w);
    if(perItem){
      const items=[...track.children]; let best=1e9;
      items.forEach((it,i)=>{ const d=Math.abs(it.offsetLeft - scroller.scrollLeft); if(d<best){best=d;idx=i;} });
    }
    idx = Math.min(Math.max(idx,0), Math.max(pages-1,0));
    $$('button',dotsWrap).forEach((b,i)=>b.classList.toggle('on', i===idx));
  };
  scroller.addEventListener('scroll', ()=>requestAnimationFrame(update), {passive:true});
  window.addEventListener('resize', update);
  requestAnimationFrame(update);
  setTimeout(update, 600);
}
function initCarousels(){
  $$('[data-car]').forEach(car=>{
    const track = car.querySelector('.car-track') || car;
    makeDots(car, track);
  });
}
/* tabs: rotate list */
function bindTabs(sectionEl){
  const tabs = $$('.tab', sectionEl); if(!tabs.length) return;
  const track = $('.car-track', sectionEl) || $('.grid5', sectionEl) || $('.blog-grid', sectionEl);
  const host = track?.parentElement; if(!host) return;
  const cardsHost = sectionEl.querySelector('[data-cards]') || track;
  let original = null;
  tabs.forEach((tab, ti)=>{
    tab.addEventListener('click', ()=>{
      tabs.forEach(t=>t.classList.remove('active')); tab.classList.add('active');
      const items = [...cardsHost.children];
      if(!original) original = items.map(el=>el._p||null);
      if(original.some(Boolean)){
        const shift = ti*3 % original.length;
        const rotated = original.slice(shift).concat(original.slice(0,shift));
        if(cardsHost.classList.contains('car-track') || cardsHost.classList.contains('grid5')) renderCardsInto(cardsHost, rotated);
        const carBox = cardsHost.closest('.car');
        if(carBox) carBox.scrollTo({left:0}); else if(cardsHost.classList.contains('car-track')) cardsHost.scrollLeft=0;
      }
    });
  });
}

/* countdown */
function startCountdown(el){
  if(!el) return;
  let end = Date.now() + ((2*24+13)*3600 + 16*60 + 43)*1000;
  const boxes = $$('.count .box', el.parentElement);
  const tick=()=>{
    let s = Math.max(0, Math.floor((end-Date.now())/1000));
    const d=Math.floor(s/86400), h=Math.floor(s%86400/3600), m=Math.floor(s%3600/60), sec=s%60;
    const vals=[String(d).padStart(2,'0'),String(h).padStart(2,'0'),String(m).padStart(2,'0'),String(sec).padStart(2,'0')];
    boxes.forEach((b,i)=>{ if(b) b.textContent=vals[i]; });
  };
  tick(); setInterval(tick,1000);
}