// Relationships between content. Add an id here to connect it everywhere.
// Artwork ids are in works.js, memory ids in diary-data.js. Only add links you know are true.
window.LINKS={
 skills:{ // skill name (as in skills.js): [artwork or memory ids]
  'Watercolour':['jamuna','radhika'],'Acrylic Painting':['mahalakshmi'],'Poster Colour':['bal-krishna','ganesha','pavilion'],
  'Portraiture':['bani-thani','veil','royal-woman'],
  'Madhubani Painting':['lift-murals'],'Rajasthani Miniature Painting':['bani-thani','royal-woman'],'Indian Folk Art':['durga','patachitra','lift-murals'],
  'Clay Modelling':['memory-006','memory-002'],'Sculpture':['memory-006','memory-001'],
  'Mural Art':['ajanta','lift-murals','memory-010','memory-003'],'Wall Painting':['ajanta','lift-murals','memory-010'],'Creative Craft':['bottle','memory-008'],
  'Visual Composition':['mahalakshmi']},
 achievements:[['Wall Painting'],['Painting & Colour Media'],[],['Mural Art']], // same order as achievements.js; skill or category names
 memories:{'memory-003':'ajanta','memory-010':'ajanta','memory-008':'bottle'} // diary memory: related artwork
};
