document.getElementById("voteForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const form = new FormData(e.target);
  const party = form.get("party");
  const comment = form.get("comment");
  if (!party) return alert("Please select a party.");

  const res = await fetch("/vote", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ party, comment })
  });
  const data = await res.json();
  showResults(data);
});

function showResults(data) {
  const resultsDiv = document.getElementById("results");
  resultsDiv.style.display = "block";
  resultsDiv.innerHTML = "<h2>Live Results</h2>";
  for (const [party, count] of Object.entries(data.votes)) {
    const percent = ((count / data.total) * 100).toFixed(2);
    resultsDiv.innerHTML += `<p><strong>${party}:</strong> ${count} vote(s) - ${percent}%</p>`;
  }
  if (data.comments.length) {
    resultsDiv.innerHTML += "<h3>Comments</h3>";
    data.comments.forEach(c => {
      resultsDiv.innerHTML += `<p>${c}</p>`;
    });
  }
}
