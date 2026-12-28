/* Saltério de quatro semanas da Liturgia das Horas (Laudes, Vésperas, Completas).
   Referências na numeração hebraica moderna; o site converte para a da Bíblia Figueiredo (Vulgata).
   Fontes: tabela do saltério de 4 semanas (Liturgy Office, Conferência dos Bispos da Inglaterra e País de Gales)
   e índice do saltério de catholic-resources.org; ordem das partes e regras: Instrução Geral da Liturgia das Horas, nn. 41-54, 84-92, 133-135. */
window.HORAS={
 semanas:{
  1:{dom:{v1:['Sl 141,1-9','Sl 142','Fl 2,6-11'],l:['Sl 63,2-9','Dn 3,57-88.56','Sl 149'],v2:['Sl 110,1-5.7','Sl 114,1-8','Ap 19,1-7']},
     seg:{l:['Sl 5,2-10.12-13','1Cr 29,10-13','Sl 29'],v:['Sl 11','Sl 15','Ef 1,3-10']},
     ter:{l:['Sl 24','Tb 13,1-8','Sl 33'],v:['Sl 20','Sl 21,2-8.14','Ap 4,11; 5,9.10.12']},
     qua:{l:['Sl 36','Jt 16,2-3.13-15','Sl 47'],v:['Sl 27','Cl 1,12-20']},
     qui:{l:['Sl 57','Jr 31,10-14','Sl 48'],v:['Sl 30','Sl 32','Ap 11,17-18; 12,10-12']},
     sex:{l:['Sl 51','Is 45,15-25','Sl 100'],v:['Sl 41','Sl 46','Ap 15,3-4']},
     sab:{l:['Sl 119,145-152','Ex 15,1-4.8-13.17-18','Sl 117']}},
  2:{dom:{v1:['Sl 119,105-112','Sl 16','Fl 2,6-11'],l:['Sl 118','Dn 3,52-57','Sl 150'],v2:['Sl 110,1-5.7','Sl 115','Ap 19,1-7']},
     seg:{l:['Sl 42','Eclo 36,1-5.10-13','Sl 19,1-7'],v:['Sl 45,2-18','Ef 1,3-10']},
     ter:{l:['Sl 43','Is 38,10-14.17-20','Sl 65'],v:['Sl 49','Ap 4,11; 5,9.10.12']},
     qua:{l:['Sl 77','1Sm 2,1-10','Sl 97'],v:['Sl 62','Sl 67','Cl 1,12-20']},
     qui:{l:['Sl 80','Is 12,1-6','Sl 81'],v:['Sl 72,2-19','Ap 11,17-18; 12,10-12']},
     sex:{l:['Sl 51','Hab 3,2-4.13.15-19','Sl 147,12-20'],v:['Sl 116,1-9','Sl 121','Ap 15,3-4']},
     sab:{l:['Sl 92','Dt 32,1-12','Sl 8']}},
  3:{dom:{v1:['Sl 113','Sl 116,10-19','Fl 2,6-11'],l:['Sl 93','Dn 3,57-88.56','Sl 148'],v2:['Sl 110,1-5.7','Sl 111','Ap 19,1-7']},
     seg:{l:['Sl 84','Is 2,2-5','Sl 96'],v:['Sl 123','Sl 124','Ef 1,3-10']},
     ter:{l:['Sl 85','Is 26,1-4.7-9.12','Sl 67'],v:['Sl 125','Sl 131','Ap 4,11; 5,9.10.12']},
     qua:{l:['Sl 86','Is 33,13-16','Sl 98'],v:['Sl 126','Sl 127','Cl 1,12-20']},
     qui:{l:['Sl 87','Is 40,10-17','Sl 99'],v:['Sl 132','Ap 11,17-18; 12,10-12']},
     sex:{l:['Sl 51','Jr 14,17-21','Sl 100'],v:['Sl 135','Ap 15,3-4']},
     sab:{l:['Sl 119,145-152','Sb 9,1-6.9-11','Sl 117']}},
  4:{dom:{v1:['Sl 122','Sl 130','Fl 2,6-11'],l:['Sl 118','Dn 3,52-57','Sl 150'],v2:['Sl 110,1-5.7','Sl 112','Ap 19,1-7']},
     seg:{l:['Sl 90','Is 42,10-16','Sl 135,1-12'],v:['Sl 136','Ef 1,3-10']},
     ter:{l:['Sl 101','Dn 3,26.27.29.34-41','Sl 144,1-10'],v:['Sl 137,1-6','Sl 138','Ap 4,11; 5,9.10.12']},
     qua:{l:['Sl 108','Is 61,10–62,5','Sl 146'],v:['Sl 139,1-18.23-24','Cl 1,12-20']},
     qui:{l:['Sl 143,1-11','Is 66,10-14','Sl 147,1-11'],v:['Sl 144','Ap 11,17-18; 12,10-12']},
     sex:{l:['Sl 51','Tb 13,8-11.13-15','Sl 147,12-20'],v:['Sl 145','Ap 15,3-4']},
     sab:{l:['Sl 92','Ez 36,24-28','Sl 8']}}},
 /* Completas: ciclo de uma semana. "sab" = depois das I Vésperas do domingo; "dom" = depois das II Vésperas. */
 completas:{dom:['Sl 91'],seg:['Sl 86'],ter:['Sl 143,1-11'],qua:['Sl 31,2-6','Sl 130'],qui:['Sl 16'],sex:['Sl 88'],sab:['Sl 4','Sl 134']},
 quaresmaDomV2:'1Pd 2,21-24',
 cantico:{l:['Benedictus','Cântico de Zacarias','Lc 1,68-79'],v:['Magnificat','Cântico de Maria','Lc 1,46-55'],c:['Nunc dimittis','Cântico de Simeão','Lc 2,29-32']},
 intro:{l:'Sl 51,17',outras:'Sl 70,2',invitatorio:'Sl 95'},
 /* livros em que a Bíblia Figueiredo (Vulgata) numera os versículos de outro jeito: só link ao capítulo */
 soLink:['Tb','Jt','Eclo']
};
