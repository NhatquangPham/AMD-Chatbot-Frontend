import Badge from "../../components/common/Badge";
import { leadTone } from "../../utils/statusHelpers";

export default function LeadStatusBadge({ status }) {
  return <Badge dot tone={leadTone[status]}>{status}</Badge>;
}

