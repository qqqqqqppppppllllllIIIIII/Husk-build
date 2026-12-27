// cad/undo.h — 命令式撤销的最薄一层（06 §7）：一次提交 = 一条命令
#pragma once

#include <cstddef>
#include <string>
#include <vector>

#include "cad/document.h"

namespace cad {

class CommandStack {
 public:
  struct Entry {
    std::string label;
    DocumentState before;
    DocumentState after;
  };

  explicit CommandStack(std::size_t limit = 100) : limit_(limit) {}

  // 新命令入栈时清空 redo（06 §7.2）
  void push(std::string label, DocumentState before, DocumentState after);

  bool undo(DocumentState& state);
  bool redo(DocumentState& state);

  bool canUndo() const { return !undoStack_.empty(); }
  bool canRedo() const { return !redoStack_.empty(); }
  std::size_t undoDepth() const { return undoStack_.size(); }
  std::size_t redoDepth() const { return redoStack_.size(); }
  std::string undoLabel() const { return undoStack_.empty() ? std::string() : undoStack_.back().label; }
  std::string redoLabel() const { return redoStack_.empty() ? std::string() : redoStack_.back().label; }

  void clear();

 private:
  std::vector<Entry> undoStack_;
  std::vector<Entry> redoStack_;
  std::size_t limit_ = 100;
};

}  // namespace cad
