const cv = {
    infos: {
    nom:'DRAME',
    prenom: 'Soumayatta',
    profil: 'Etudiante',
    },
    contact: {
         email: 'soumayatta.drame@univ-thies.sn',
         telephone: '77 659 79 63',
         adresse: 'Darou Salam Nioro',
    },
    competences:
        [ 'HTML','CSS','javascript'] ,  
    Experience_professionnelle: 
        ['formation a la senelec','fomation bureautique','serveur dans un restaurant'],
    parcours: [
        {annee: 2025,encours:'licence2 informatique'},
        { annee: 2024,passe:'licence1 informatique'},
        { annee: 2024,diplome:'licence1 informatique'}
   
    ]
};
function afficherCV(cv) {
    console.log ("CURRICULUM VITAE\n");
    console.log ("nom",cv.nom);
    console.log ("prenom",cv.prenom);
    console.log ("profil",cv.profil);
    console.log ("contact",cv.contact);
    console.log ("competences",cv.competences);
    console.log ("Experience_professionnelle",cv.Experience_professionnelle);
    console.log ("parcours",cv.parcours);
}