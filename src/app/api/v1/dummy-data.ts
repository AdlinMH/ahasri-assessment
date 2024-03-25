import { GET_SourceListRes } from "@/api/source-list"

export const dummyItem: GET_SourceListRes = [
  {
    id: 43,
    name: "Test Project",
    state: 1,
    is_active: true,
    created_at_unix: 1695833550,
    updated_at_unix: 1695833982,
    owner_id: 0,
    chronos_optimization_id: 0,
    raw_data: "",
    data_url: "",
    optimization_state: 1,
    optimization_progress: 0,
    project_data: undefined
  }
]