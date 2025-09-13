/*
We are diligently pursuing our elusive operative, Matthew Knight, 
who also goes by the alias Roy Miller. 
He employs a nomadic lifestyle to evade detection, constantly moving from one location to another, 
with each of his journeys following a perplexing and non-standard sequence of itineraries. 
Our mission is to decipher the routes he will undertake during each of his voyages.

Task:
  You've been provided with an array of itinerary routes, 
  decipher the precise destinations he will visit in the 
  correct sequence according to his meticulously planned itineraries.

Example:
  Based on the provided routes:
  [ [USA, BRA], [JPN, PHL], [BRA, UAE], [UAE, JPN] ]
  The correct sequence of destinations is:
  "USA, BRA, UAE, JPN, PHL"

Note:
  You can safely assume that there will be no duplicate locations with distinct routes.
  All routes provided will have non-empty itineraries.
  There will always be at least one (1) route connecting one waypoint to another.
*/


// Solution

function findRoutes(routes) {
  let r1=routes.map(x=>x[0]),r2=routes.map(x=>x[1]),r={},
      start=r1.filter(x=>!r2.includes(x))[0],rs=[start]
  routes.forEach(x=>r[x[0]]=x[1])
  while(rs.length<=routes.length) rs.push(start=r[start])
  return rs.join(", ")
}

// or

function findRoutes(routes) {
  const arr = routes.reduce((a,c) => a.concat(c),[]);
  const startValue = routes.find(e => arr.indexOf(e[0])==arr.lastIndexOf(e[0]));
  return routes.slice(1).reduce((a,c,i) => a.concat(routes.find(e => e[0]==a[a.length-1])[1]),startValue).join(', ');
}