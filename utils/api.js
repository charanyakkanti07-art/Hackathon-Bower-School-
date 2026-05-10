/**
 * Fetches candidates from the Trickle database and maps them to the expected frontend format.
 */
async function fetchCandidates() {
  try {
    const response = await trickleListObjects('candidate', 100, true);
    
    return response.items.map(item => {
      const data = item.objectData;
      // Ensure skills is an array, as it might be stored as a comma-separated string depending on how it was inserted
      const skillsArray = typeof data.skills === 'string' ? data.skills.split(',').map(s => s.trim()) : (data.skills || []);
      
      return {
        id: item.objectId,
        name: data.name,
        role: data.role,
        stage: data.stage,
        score: Number(data.score),
        ctcCurrent: Number(data.ctcCurrent),
        budgetMax: Number(data.budgetMax),
        skills: skillsArray,
        hikePercentage: Number(data.hikePercentage),
        avatar: data.avatar
      };
    });
  } catch (error) {
    console.error("Failed to fetch candidates from Trickle DB:", error);
    return [];
  }
}