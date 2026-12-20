// Exact scoped subset of the pinned WEB-015B registry; only synthetic inputs.
export const registrySha = "69ea30b11345b9eae9786e8182dfbbb9d21589d7ff9cd29b357723609c6be20f";
export const tasks = {
  "SK10:reschedule": {
    "title": "Thông báo đổi lịch",
    "reference": "8c30bf3ee5c1aaea1d6f69aae43a51c5a18eddc9bc6e793dff568c3cf8ccefd1",
    "fixture": "5858a2ef584e314a2dd13ff851b531e20903e62e83632e43bc81a0e8b8eacb5f",
    "fields": [
      {
        "path": "data/confirmed_fields/date",
        "label": "Ngày",
        "kind": "date",
        "default": "2026-12-18"
      },
      {
        "path": "data/confirmed_fields/old_time",
        "label": "Giờ cũ",
        "kind": "time",
        "default": "08:00"
      },
      {
        "path": "data/confirmed_fields/new_time",
        "label": "Giờ mới",
        "kind": "time",
        "default": "10:00"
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
  },
  "SK10:rewrite": {
    "title": "Biên tập nội bộ",
    "reference": "8c30bf3ee5c1aaea1d6f69aae43a51c5a18eddc9bc6e793dff568c3cf8ccefd1",
    "fixture": "b4030aa98dbe69f2dbd7379d4e55b9380fd9579afa07ca0859a164eb952837a0",
    "fields": []
  },
  "SK10:faq": {
    "title": "FAQ hướng dẫn từ nguồn",
    "reference": "8c30bf3ee5c1aaea1d6f69aae43a51c5a18eddc9bc6e793dff568c3cf8ccefd1",
    "fixture": "4ca163d59e2f9c770952a009e1bb5178c2e53e92a86d3a3cf70c2e88290be014",
    "fields": []
  },
  "SK08:effectiveness": {
    "title": "Kiểm khoảng ngày mô phỏng",
    "reference": "0b6575d60c4c9856a30e67f902e1a3c1c0a60f630754b688d8539d9a50e6d862",
    "fixture": "0aa7f39a7c6b6dbede9fd83189e756e01c571b1cc754c041b402aaaeee1fd292",
    "fields": [
      {
        "path": "data/as_of",
        "label": "Ngày đối chiếu mô phỏng",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK08:conflict": {
    "title": "Nhóm nội dung khác biệt",
    "reference": "0b6575d60c4c9856a30e67f902e1a3c1c0a60f630754b688d8539d9a50e6d862",
    "fixture": "0aa7f39a7c6b6dbede9fd83189e756e01c571b1cc754c041b402aaaeee1fd292",
    "fields": [
      {
        "path": "data/as_of",
        "label": "Ngày đối chiếu mô phỏng",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK08:questions": {
    "title": "Câu hỏi cần xác minh",
    "reference": "0b6575d60c4c9856a30e67f902e1a3c1c0a60f630754b688d8539d9a50e6d862",
    "fixture": "0aa7f39a7c6b6dbede9fd83189e756e01c571b1cc754c041b402aaaeee1fd292",
    "fields": [
      {
        "path": "data/as_of",
        "label": "Ngày đối chiếu mô phỏng",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK09:versions": {
    "title": "Đối chiếu phiên bản",
    "reference": "2cf185eba6f954f8eaa3d108763e8a333ea0cb2f59aeac4a3cc287f6665c0da0",
    "fixture": "d2bf160e74d1d1e0f2393b655aca8adccb93365b8986435b8f8a46d06e34d49c",
    "fields": [
      {
        "path": "data/declared_transfer_date",
        "label": "Ngày bàn giao khai báo",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK09:toc": {
    "title": "Lập mục lục tài liệu",
    "reference": "2cf185eba6f954f8eaa3d108763e8a333ea0cb2f59aeac4a3cc287f6665c0da0",
    "fixture": "d2bf160e74d1d1e0f2393b655aca8adccb93365b8986435b8f8a46d06e34d49c",
    "fields": [
      {
        "path": "data/declared_transfer_date",
        "label": "Ngày bàn giao khai báo",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK09:duplicate": {
    "title": "Cảnh báo dấu hiệu trùng",
    "reference": "2cf185eba6f954f8eaa3d108763e8a333ea0cb2f59aeac4a3cc287f6665c0da0",
    "fixture": "d2bf160e74d1d1e0f2393b655aca8adccb93365b8986435b8f8a46d06e34d49c",
    "fields": [
      {
        "path": "data/declared_transfer_date",
        "label": "Ngày bàn giao khai báo",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK06:agenda": {
    "title": "Lập chương trình họp",
    "reference": "b59042c1abaa9a3781b445cba30c473f34d89a3354a1728ea6954d044fcb4db2",
    "fixture": "d3aa519a7aeaa90d439648e1b1358ea6e55f4eb2168fb8aadafe5107645a3a6f",
    "fields": [
      {
        "path": "data/time_window/date",
        "label": "Ngày họp",
        "kind": "date",
        "default": "2026-12-18"
      },
      {
        "path": "data/time_window/start",
        "label": "Bắt đầu",
        "kind": "time",
        "default": "08:00"
      },
      {
        "path": "data/time_window/end",
        "label": "Kết thúc",
        "kind": "time",
        "default": "08:30"
      },
      {
        "path": "data/agenda_items/0/minutes",
        "label": "Phút: Cập nhật",
        "kind": "int",
        "min": 1,
        "max": 180,
        "default": 10
      },
      {
        "path": "data/agenda_items/1/minutes",
        "label": "Phút: Thảo luận",
        "kind": "int",
        "min": 1,
        "max": 180,
        "default": 15
      },
      {
        "path": "data/agenda_items/2/minutes",
        "label": "Phút: Chốt việc",
        "kind": "int",
        "min": 1,
        "max": 180,
        "default": 5
      }
    ]
  },
  "SK06:questions": {
    "title": "Chuẩn bị câu hỏi giao ban",
    "reference": "b59042c1abaa9a3781b445cba30c473f34d89a3354a1728ea6954d044fcb4db2",
    "fixture": "d3aa519a7aeaa90d439648e1b1358ea6e55f4eb2168fb8aadafe5107645a3a6f",
    "fields": []
  },
  "SK06:decision-log": {
    "title": "Theo dõi kết luận và đề xuất",
    "reference": "b59042c1abaa9a3781b445cba30c473f34d89a3354a1728ea6954d044fcb4db2",
    "fixture": "d3aa519a7aeaa90d439648e1b1358ea6e55f4eb2168fb8aadafe5107645a3a6f",
    "fields": []
  },
  "SK06:follow-up": {
    "title": "Nhắc việc sau họp",
    "reference": "b59042c1abaa9a3781b445cba30c473f34d89a3354a1728ea6954d044fcb4db2",
    "fixture": "d3aa519a7aeaa90d439648e1b1358ea6e55f4eb2168fb8aadafe5107645a3a6f",
    "fields": []
  },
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
  "SK07:week-plan": {
    "title": "Kế hoạch tuần",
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
  "SK07:deadline-check": {
    "title": "Rà hạn công việc",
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
  "SK07:overlap": {
    "title": "Phát hiện lịch trùng",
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
  "SK07:dependency": {
    "title": "Kiểm tra phụ thuộc",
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
  "SK07:handoff-report": {
    "title": "Tổng hợp tiến độ bàn giao",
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
  },
  "SK09:compare": {
    "title": "Đối chiếu hồ sơ",
    "reference": "2cf185eba6f954f8eaa3d108763e8a333ea0cb2f59aeac4a3cc287f6665c0da0",
    "fixture": "d2bf160e74d1d1e0f2393b655aca8adccb93365b8986435b8f8a46d06e34d49c",
    "fields": [
      {
        "path": "data/declared_transfer_date",
        "label": "Ngày bàn giao khai báo",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK09:handover": {
    "title": "Danh mục bàn giao",
    "reference": "2cf185eba6f954f8eaa3d108763e8a333ea0cb2f59aeac4a3cc287f6665c0da0",
    "fixture": "d2bf160e74d1d1e0f2393b655aca8adccb93365b8986435b8f8a46d06e34d49c",
    "fields": [
      {
        "path": "data/declared_transfer_date",
        "label": "Ngày bàn giao khai báo",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK10:acknowledge": {
    "title": "Xác nhận tiếp nhận",
    "reference": "8c30bf3ee5c1aaea1d6f69aae43a51c5a18eddc9bc6e793dff568c3cf8ccefd1",
    "fixture": "f256ea44743838e60cab9c194cfe714603b330e4a691c4df90bcb8a857c2c9ff",
    "fields": [
      {
        "path": "data/confirmed_fields/received",
        "label": "Số lượng nhận khai báo",
        "kind": "int",
        "min": 0,
        "max": 1000,
        "default": 2
      },
      {
        "path": "data/confirmed_fields/date",
        "label": "Ngày nhận",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK08:source-list": {
    "title": "Danh mục nguồn tham khảo",
    "reference": "0b6575d60c4c9856a30e67f902e1a3c1c0a60f630754b688d8539d9a50e6d862",
    "fixture": "0aa7f39a7c6b6dbede9fd83189e756e01c571b1cc754c041b402aaaeee1fd292",
    "fields": [
      {
        "path": "data/as_of",
        "label": "Ngày đối chiếu mô phỏng",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK08:scope-check": {
    "title": "Đối chiếu phạm vi khai báo",
    "reference": "0b6575d60c4c9856a30e67f902e1a3c1c0a60f630754b688d8539d9a50e6d862",
    "fixture": "0aa7f39a7c6b6dbede9fd83189e756e01c571b1cc754c041b402aaaeee1fd292",
    "fields": [
      {
        "path": "data/as_of",
        "label": "Ngày đối chiếu mô phỏng",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK08:claim-check": {
    "title": "Đối chiếu trích dẫn mô phỏng",
    "reference": "0b6575d60c4c9856a30e67f902e1a3c1c0a60f630754b688d8539d9a50e6d862",
    "fixture": "0aa7f39a7c6b6dbede9fd83189e756e01c571b1cc754c041b402aaaeee1fd292",
    "fields": [
      {
        "path": "data/as_of",
        "label": "Ngày đối chiếu mô phỏng",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  },
  "SK09:inventory": {
    "title": "Lập danh mục hồ sơ",
    "reference": "2cf185eba6f954f8eaa3d108763e8a333ea0cb2f59aeac4a3cc287f6665c0da0",
    "fixture": "d2bf160e74d1d1e0f2393b655aca8adccb93365b8986435b8f8a46d06e34d49c",
    "fields": [
      {
        "path": "data/declared_transfer_date",
        "label": "Ngày bàn giao khai báo",
        "kind": "date",
        "default": "2026-12-16"
      }
    ]
  }
} as const;
export type TaskId = keyof typeof tasks;
export const isTask = (id: unknown): id is TaskId => typeof id === 'string' && Object.hasOwn(tasks,id);
