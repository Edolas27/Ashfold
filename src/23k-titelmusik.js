/* ---------------- Edo 20.12. 12:36: Titelmusik. Getragenes Thema in a-Moll, verwandt mit der Oberwelt, mit tiefem Echo und leisem Puls. Spielt auf dem Titelbild, sobald der Ton nach der ersten Eingabe frei ist. ---------------- */
SONGS.titel={bpm:88,lw:'triangle',bw:'triangle',lv:.2,bv:.2,ll:1.5,bl:1.8,echo:[4,-12],ew:'sine',drum:[1,0,3,0,2,0,3,3],
 lead:[69,0,0,72,76,0,74,72,71,0,0,67,69,0,0,0, 72,0,0,76,77,0,76,74,76,0,0,72,74,0,0,0, 76,0,79,0,84,0,83,81,79,0,76,0,77,76,74,72, 71,0,72,74,76,0,0,71,69,0,0,0,0,0,0,0],
 bass:[45,0,52,0,45,0,52,0,43,0,50,0,45,0,52,0, 41,0,48,0,41,0,48,0,48,0,55,0,43,0,50,0, 48,0,55,0,45,0,52,0,43,0,50,0,41,0,48,0, 40,0,47,0,40,0,47,0,45,0,52,0,45,0,0,0]};
{const _mt=musicTick;musicTick=function(){if(typeof G!=='undefined'&&G.mode==='title'&&curSong!=='titel')setMusic('titel');return _mt();};}
