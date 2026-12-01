class RoundRobin:
    """Takes turns: boat A, B, C, then A again."""

    def __init__(self, servers):
        self.servers = servers
        self.turn = 0

    def pick(self, active):
        server = self.servers[self.turn % len(self.servers)]
        self.turn += 1
        return server


class LeastConnections:
    """Sends the request to the server with the fewest requests still in progress."""

    def __init__(self, servers):
        self.servers = servers

    def pick(self, active):
        return min(self.servers, key=lambda server: active[server])  # ties go to the first


class SmoothWeighted:
    """Weighted round robin that spreads the heavy server's turns out instead of bunching them."""

    def __init__(self, weights):
        self.weights = weights
        self.current = {server: 0 for server in weights}

    def pick(self, active):
        total = sum(self.weights.values())
        for server, weight in self.weights.items():
            self.current[server] += weight
        best = max(self.weights, key=lambda server: self.current[server])  # ties go to the first
        self.current[best] -= total
        return best


def simulate(name, balancer, servers, durations):
    """Request t arrives at second t and keeps its server busy for durations[t] seconds."""
    running = []  # (finish time, server)
    picks = []
    for now, duration in enumerate(durations):
        running = [(end, server) for end, server in running if end > now]
        active = {server: 0 for server in servers}
        for _, server in running:
            active[server] += 1
        server = balancer.pick(active)
        running.append((now + duration, server))
        picks.append(server)
    counts = ", ".join(f"{server}={picks.count(server)}" for server in servers)
    print(f"{name}: {' '.join(picks)}  ({counts})")


boats = ["A", "B", "C"]
# The first passenger group is slow to board and keeps boat A busy for a long time.
durations = [6, 1, 2, 1, 3, 1, 1, 2, 1]

simulate("Lần lượt", RoundRobin(boats), boats, durations)
simulate("Ít khách nhất", LeastConnections(boats), boats, durations)
simulate("Theo sức chở 3:1:1", SmoothWeighted({"A": 3, "B": 1, "C": 1}), boats, [1] * 10)

# Output:
# Lần lượt: A B C A B C A B C  (A=3, B=3, C=3)
# Ít khách nhất: A B B C B C A A B  (A=3, B=4, C=2)
# Theo sức chở 3:1:1: A B A C A A B A C A  (A=6, B=2, C=2)
