import Badge from "../../components/common/Badge";
import { followupTone } from "../../utils/statusHelpers";

export default function FollowUpStatusBadge({ status }) {
  return <Badge dot tone={followupTone[status]}>{status}</Badge>;
}

