// Exact scoped subset of the pinned WEB-015B registry; only synthetic inputs.
export const registrySha = "69ea30b11345b9eae9786e8182dfbbb9d21589d7ff9cd29b357723609c6be20f";
export const tasks = {
  "SK06:minutes": {
    "title": "Biên bản họp dự thảo",
    "reference": "b59042c1abaa9a3781b445cba30c473f34d89a3354a1728ea6954d044fcb4db2",
    "fixture": "d3aa519a7aeaa90d439648e1b1358ea6e55f4eb2168fb8aadafe5107645a3a6f",
    "fields": []
  },
  "SK06:action-handoff": {
    "title": "Lọc nhiệm vụ bàn giao",
    "reference": "b59042c1abaa9a3781b445cba30c473f34d89a3354a1728ea6954d044fcb4db2",
    "fixture": "d3aa519a7aeaa90d439648e1b1358ea6e55f4eb2168fb8aadafe5107645a3a6f",
    "fields": []
  },
  "SK07:tracker": {
    "title": "Theo dõi công việc",
    "reference": "d8eddfed530e84305e1e4f6420a99b584b57701ce6f4c84c6075954458fa01e9",
    "fixture": "f59c9c918659223d7badc09ea2c49077954b171e744edb134c4ba2d577c3ae69",
    "fields": [
      {
        "path": "data/as_of",
        "label": "Ngày đối chiếu",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK10:clarify": {
    "title": "Yêu cầu bổ sung thông tin",
    "reference": "8c30bf3ee5c1aaea1d6f69aae43a51c5a18eddc9bc6e793dff568c3cf8ccefd1",
    "fixture": "0de5e671b46bfb2bf493e100f394d39c97fd555c74990dadf7d481885c91a8d6",
    "fields": []
  },
  "SK10:invite": {
    "title": "Thư mời nội bộ",
    "reference": "8c30bf3ee5c1aaea1d6f69aae43a51c5a18eddc9bc6e793dff568c3cf8ccefd1",
    "fixture": "bfd8d1ea2be7d2a9c284ccbfb2cd89ec4522d1050800cede0286ac28e249bce1",
    "fields": [
      {
        "path": "data/confirmed_fields/date",
        "label": "Ngày",
        "kind": "date",
        "default": "2026-12-18"
      },
      {
        "path": "data/confirmed_fields/time",
        "label": "Giờ",
        "kind": "time",
        "default": "08:00"
      },
      {
        "path": "data/confirmed_fields/room",
        "label": "Phòng giả lập",
        "kind": "enum",
        "choices": [
          "P1",
          "P2",
          "P3",
          "P4"
        ],
        "default": "P3"
      }
    ]
  }
} as const;
export type TaskId = keyof typeof tasks;
export const isTask = (id: unknown): id is TaskId => typeof id === 'string' && Object.hasOwn(tasks,id);
