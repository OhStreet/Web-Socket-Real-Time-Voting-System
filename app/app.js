const socket = io();

// Handle voting
function vote(option) {
    socket.emit('vote', option);
}

// Handle poll reset
function resetPoll() {
    socket.emit('reset');
}

// Update results when received from server
socket.on('updateResults', (votes) => {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';

    const total = Object.values(votes).reduce((a, b) => a + b, 0);

    // Create result bars
    for (let option in votes) {
        const count = votes[option];
        const percent = total ? (count / total) * 100 : 0;

        // Wrapper
        const wrapper = document.createElement('div');
        wrapper.className = 'result-item';

        // Top row (label + count)
        const header = document.createElement('div');
        header.className = 'result-header';

        const label = document.createElement('span');
        label.textContent = option;

        const voteCount = document.createElement('span');
        voteCount.textContent = `${count} vote${count !== 1 ? 's' : ''}`;

        header.appendChild(label);
        header.appendChild(voteCount);

        // Bar
        const bar = document.createElement('div');
        bar.className = 'bar';

        const fill = document.createElement('div');
        fill.className = 'fill';
        fill.style.width = percent + '%';

        bar.appendChild(fill);

        // Assemble
        wrapper.appendChild(header);
        wrapper.appendChild(bar);

        resultsDiv.appendChild(wrapper);
    }
});