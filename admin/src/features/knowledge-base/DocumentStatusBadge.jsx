import Badge from "../../components/common/Badge";
import { documentTone } from "../../utils/statusHelpers";

export default function DocumentStatusBadge({ status }) {
  return <Badge dot tone={documentTone[status]}>{status}</Badge>;
}

