/**
 * JSONFormatter - JSON Tool
 */

class JSONFormatter {
  format(json) {
    return JSON.stringify(JSON.parse(json), null, 2);
  }

  minify(json) {
    return JSON.stringify(JSON.parse(json));
  }

  validate(json) {
    try {
      JSON.parse(json);
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = { JSONFormatter };
