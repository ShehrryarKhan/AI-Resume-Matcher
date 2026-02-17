document.getElementById("matchForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const fileInput = document.getElementById("resume");
    const jobDescription = document.getElementById("jobDescription").value;

    const formData = new FormData();
    formData.append("resume", fileInput.files[0]);
    formData.append("job_description", jobDescription);

    const response = await fetch("http://127.0.0.1:8000/match", {
        method: "POST",
        body: formData
    });

    const data = await response.json();

    document.getElementById("result").innerHTML =
        "Match Score: <strong>" + data.match_score + "%</strong>";
});
