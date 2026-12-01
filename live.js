
(() => {
    const $ = id => document.getElementById(id);

    const API = "https://api.tfl.gov.uk/";
    const REFRESH_INTERVAL = 30000;

    let busy = false;
    let lastSuccessfulUpdate = null;

    async function get(path) {
        const response = await fetch(API + path, {
            signal: AbortSignal.timeout(12000)
        });

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        return response.json();
    }

    async function refreshLiveData() {
        if (busy) return;

        busy = true;
        $("refreshLive").disabled = true;

        if (!lastSuccessfulUpdate) {
            $("liveStatus").textContent =
                "Connecting to TfL live network...";
        }

        try {
            const [status, arrivals] = await Promise.all([
                get("Line/piccadilly/Status"),
                get("Line/piccadilly/Arrivals")
            ]);

            const stations = FlowEngine.stations;

            const rows = arrivals
                .filter(train =>
                    stations.some(station =>
                        train.stationName === station + " Underground Station" ||
                        train.stationName === station
                    ) &&
                    /eastbound/i.test(train.platformName || "")
                )
                .sort((a, b) =>
                    a.timeToStation - b.timeToStation
                )
                .slice(0, 8);

            lastSuccessfulUpdate = new Date();

            const lineStatus = status[0]?.lineStatuses
                ?.map(item => item.statusSeverityDescription)
                .join(" · ") || "Status unavailable";

            $("liveStatus").textContent =
                "LIVE TfL DATA · " +
                lineStatus +
                " · Updated " +
                lastSuccessfulUpdate.toLocaleTimeString("en-GB");

            $("liveArrivals").replaceChildren();

            if (!rows.length) {
                $("liveArrivals").textContent =
                    "No matching eastbound arrivals.";
            }

            for (const train of rows) {
                const row = document.createElement("div");

                const minutes = Math.max(
                    0,
                    Math.ceil(train.timeToStation / 60)
                );

                row.textContent =
                    `${train.stationName} · ` +
                    `${train.destinationName || "Unknown destination"} · ` +
                    `${minutes} min`;

                $("liveArrivals").append(row);
            }

        } catch (error) {
            $("liveStatus").textContent = lastSuccessfulUpdate
                ? "OFFLINE · Cached predictions · Last updated " +
                  lastSuccessfulUpdate.toLocaleTimeString("en-GB")
                : "TfL feed unavailable · Simulation remains active";

            console.warn("TfL API:", error.message);

        } finally {
            busy = false;
            $("refreshLive").disabled = false;
        }
    }

    $("refreshLive").onclick = refreshLiveData;

    // Initial connection
    refreshLiveData();

    // Automatic refresh every 30 seconds
    setInterval(() => {
        if (!document.hidden) {
            refreshLiveData();
        }
    }, REFRESH_INTERVAL);

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            refreshLiveData();
        }
    });

})();
