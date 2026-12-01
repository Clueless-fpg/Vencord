import { Devs } from "@utils/constants";
import definePlugin from "@utils/types";

export default definePlugin({
    name: "HideDMsOnScreenshare",
    description: "Warns you if screensharing when opening DM's from someone",
    tags: ["Privacy", "Friends"],
    authors: [Devs.Clueless]
});
