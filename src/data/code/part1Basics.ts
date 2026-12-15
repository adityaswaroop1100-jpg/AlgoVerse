export type AlgoCodeBundle = {
  python: string;
  cpp: string;
  java: string;
};

export const PART1_BASICS_CODE: Record<string, AlgoCodeBundle> = {
  "bubble-sort": {
    python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        # Last i elements are already in their final positions
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        # Early exit if the array is already sorted
        if not swapped:
            break
    return arr

if __name__ == "__main__":
    nums = [64, 28, 82, 19, 53, 37]
    print("Before:", nums)
    print("After: ", bubble_sort(nums.copy()))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        // Last i elements are already sorted
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break; // Already sorted
    }
}

int main() {
    vector<int> nums = {64, 28, 82, 19, 53, 37};
    bubbleSort(nums);
    for (int x : nums) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            // Last i elements are already sorted
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }

    public static void main(String[] args) {
        int[] nums = {64, 28, 82, 19, 53, 37};
        bubbleSort(nums);
        System.out.println(Arrays.toString(nums));
    }
}`,
  },

  "insertion-sort": {
    python: `def insertion_sort(arr):
    # Start from index 1; index 0 is trivially sorted
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        # Shift larger elements one slot to the right
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr

if __name__ == "__main__":
    nums = [29, 10, 14, 37, 13]
    print("Sorted:", insertion_sort(nums))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& arr) {
    for (int i = 1; i < (int)arr.size(); i++) {
        int key = arr[i];
        int j = i - 1;
        // Shift larger elements right to open a spot for key
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main() {
    vector<int> nums = {29, 10, 14, 37, 13};
    insertionSort(nums);
    for (int x : nums) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void insertionSort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }

    public static void main(String[] args) {
        int[] nums = {29, 10, 14, 37, 13};
        insertionSort(nums);
        System.out.println(Arrays.toString(nums));
    }
}`,
  },

  "selection-sort": {
    python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        # Find the smallest element in the unsorted suffix
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr

if __name__ == "__main__":
    nums = [64, 25, 12, 22, 11]
    print("Sorted:", selection_sort(nums))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        swap(arr[i], arr[minIdx]);
    }
}

int main() {
    vector<int> nums = {64, 25, 12, 22, 11};
    selectionSort(nums);
    for (int x : nums) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) minIdx = j;
            }
            int temp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = temp;
        }
    }

    public static void main(String[] args) {
        int[] nums = {64, 25, 12, 22, 11};
        selectionSort(nums);
        System.out.println(Arrays.toString(nums));
    }
}`,
  },

  "merge-sort": {
    python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged

if __name__ == "__main__":
    nums = [38, 27, 43, 3, 9, 82, 10]
    print("Sorted:", merge_sort(nums))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void mergeRange(vector<int>& arr, int l, int m, int r) {
    vector<int> temp;
    int i = l, j = m + 1;
    while (i <= m && j <= r) {
        if (arr[i] <= arr[j]) temp.push_back(arr[i++]);
        else temp.push_back(arr[j++]);
    }
    while (i <= m) temp.push_back(arr[i++]);
    while (j <= r) temp.push_back(arr[j++]);
    for (int k = 0; k < (int)temp.size(); k++) arr[l + k] = temp[k];
}

void mergeSort(vector<int>& arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    mergeRange(arr, l, m, r);
}

int main() {
    vector<int> nums = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(nums, 0, nums.size() - 1);
    for (int x : nums) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void merge(int[] arr, int l, int m, int r) {
        int[] temp = new int[r - l + 1];
        int i = l, j = m + 1, k = 0;
        while (i <= m && j <= r) {
            temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
        }
        while (i <= m) temp[k++] = arr[i++];
        while (j <= r) temp[k++] = arr[j++];
        System.arraycopy(temp, 0, arr, l, temp.length);
    }

    static void mergeSort(int[] arr, int l, int r) {
        if (l >= r) return;
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }

    public static void main(String[] args) {
        int[] nums = {38, 27, 43, 3, 9, 82, 10};
        mergeSort(nums, 0, nums.length - 1);
        System.out.println(Arrays.toString(nums));
    }
}`,
  },

  "quick-sort": {
    python: `def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    if low < high:
        p = partition(arr, low, high)
        quick_sort(arr, low, p - 1)
        quick_sort(arr, p + 1, high)
    return arr

if __name__ == "__main__":
    nums = [10, 7, 8, 9, 1, 5]
    print("Sorted:", quick_sort(nums))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

int partitionArr(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) swap(arr[++i], arr[j]);
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int p = partitionArr(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }
}

int main() {
    vector<int> nums = {10, 7, 8, 9, 1, 5};
    quickSort(nums, 0, nums.size() - 1);
    for (int x : nums) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static int partition(int[] arr, int low, int high) {
        int pivot = arr[high], i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
            }
        }
        int t = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = t;
        return i + 1;
    }

    static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int p = partition(arr, low, high);
            quickSort(arr, low, p - 1);
            quickSort(arr, p + 1, high);
        }
    }

    public static void main(String[] args) {
        int[] nums = {10, 7, 8, 9, 1, 5};
        quickSort(nums, 0, nums.length - 1);
        System.out.println(Arrays.toString(nums));
    }
}`,
  },

  "heap-sort": {
    python: `def heapify(arr, n, i):
    largest = i
    left, right = 2 * i + 1, 2 * i + 2
    if left < n and arr[left] > arr[largest]:
        largest = left
    if right < n and arr[right] > arr[largest]:
        largest = right
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)

def heap_sort(arr):
    n = len(arr)
    # Step 1: Build a max-heap bottom-up
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    # Step 2: Move max root to the end and shrink heap
    for end in range(n - 1, 0, -1):
        arr[0], arr[end] = arr[end], arr[0]
        heapify(arr, end, 0)
    return arr

if __name__ == "__main__":
    nums = [12, 11, 13, 5, 6, 7]
    print("Sorted:", heap_sort(nums))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void heapify(vector<int>& arr, int n, int i) {
    int largest = i, left = 2 * i + 1, right = 2 * i + 2;
    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;
    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int end = n - 1; end > 0; end--) {
        swap(arr[0], arr[end]);
        heapify(arr, end, 0);
    }
}

int main() {
    vector<int> nums = {12, 11, 13, 5, 6, 7};
    heapSort(nums);
    for (int x : nums) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void heapify(int[] arr, int n, int i) {
        int largest = i, left = 2 * i + 1, right = 2 * i + 2;
        if (left < n && arr[left] > arr[largest]) largest = left;
        if (right < n && arr[right] > arr[largest]) largest = right;
        if (largest != i) {
            int t = arr[i]; arr[i] = arr[largest]; arr[largest] = t;
            heapify(arr, n, largest);
        }
    }

    static void heapSort(int[] arr) {
        int n = arr.length;
        for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
        for (int end = n - 1; end > 0; end--) {
            int t = arr[0]; arr[0] = arr[end]; arr[end] = t;
            heapify(arr, end, 0);
        }
    }

    public static void main(String[] args) {
        int[] nums = {12, 11, 13, 5, 6, 7};
        heapSort(nums);
        System.out.println(Arrays.toString(nums));
    }
}`,
  },

  "counting-sort": {
    python: `def counting_sort(arr):
    if not arr:
        return arr
    max_val = max(arr)
    count = [0] * (max_val + 1)
    for num in arr:
        count[num] += 1
    # Prefix sums give stable output positions
    for i in range(1, len(count)):
        count[i] += count[i - 1]
    output = [0] * len(arr)
    for num in reversed(arr):
        count[num] -= 1
        output[count[num]] = num
    return output

if __name__ == "__main__":
    nums = [4, 2, 2, 8, 3, 3, 1]
    print("Sorted:", counting_sort(nums))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

vector<int> countingSort(const vector<int>& arr) {
    if (arr.empty()) return {};
    int maxVal = *max_element(arr.begin(), arr.end());
    vector<int> count(maxVal + 1, 0), output(arr.size());
    for (int x : arr) count[x]++;
    for (int i = 1; i <= maxVal; i++) count[i] += count[i - 1];
    for (int i = (int)arr.size() - 1; i >= 0; i--) {
        output[--count[arr[i]]] = arr[i];
    }
    return output;
}

int main() {
    vector<int> nums = {4, 2, 2, 8, 3, 3, 1};
    for (int x : countingSort(nums)) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static int[] countingSort(int[] arr) {
        if (arr.length == 0) return arr;
        int maxVal = Arrays.stream(arr).max().getAsInt();
        int[] count = new int[maxVal + 1];
        int[] output = new int[arr.length];
        for (int x : arr) count[x]++;
        for (int i = 1; i <= maxVal; i++) count[i] += count[i - 1];
        for (int i = arr.length - 1; i >= 0; i--) {
            output[--count[arr[i]]] = arr[i];
        }
        return output;
    }

    public static void main(String[] args) {
        int[] nums = {4, 2, 2, 8, 3, 3, 1};
        System.out.println(Arrays.toString(countingSort(nums)));
    }
}`,
  },

  "radix-sort": {
    python: `def counting_by_digit(arr, exp):
    output = [0] * len(arr)
    count = [0] * 10
    for num in arr:
        digit = (num // exp) % 10
        count[digit] += 1
    for i in range(1, 10):
        count[i] += count[i - 1]
    for num in reversed(arr):
        digit = (num // exp) % 10
        count[digit] -= 1
        output[count[digit]] = num
    return output

def radix_sort(arr):
    if not arr:
        return arr
    max_val = max(arr)
    exp = 1
    # Sort from least significant digit to most significant digit
    while max_val // exp > 0:
        arr = counting_by_digit(arr, exp)
        exp *= 10
    return arr

if __name__ == "__main__":
    nums = [170, 45, 75, 90, 802, 24, 2, 66]
    print("Sorted:", radix_sort(nums))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void countByDigit(vector<int>& arr, int exp) {
    int n = arr.size();
    vector<int> output(n), count(10, 0);
    for (int x : arr) count[(x / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) {
        int d = (arr[i] / exp) % 10;
        output[--count[d]] = arr[i];
    }
    arr = output;
}

void radixSort(vector<int>& arr) {
    if (arr.empty()) return;
    int maxVal = *max_element(arr.begin(), arr.end());
    for (int exp = 1; maxVal / exp > 0; exp *= 10) countByDigit(arr, exp);
}

int main() {
    vector<int> nums = {170, 45, 75, 90, 802, 24, 2, 66};
    radixSort(nums);
    for (int x : nums) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void countByDigit(int[] arr, int exp) {
        int n = arr.length;
        int[] output = new int[n];
        int[] count = new int[10];
        for (int x : arr) count[(x / exp) % 10]++;
        for (int i = 1; i < 10; i++) count[i] += count[i - 1];
        for (int i = n - 1; i >= 0; i--) {
            int d = (arr[i] / exp) % 10;
            output[--count[d]] = arr[i];
        }
        System.arraycopy(output, 0, arr, 0, n);
    }

    static void radixSort(int[] arr) {
        if (arr.length == 0) return;
        int maxVal = Arrays.stream(arr).max().getAsInt();
        for (int exp = 1; maxVal / exp > 0; exp *= 10) countByDigit(arr, exp);
    }

    public static void main(String[] args) {
        int[] nums = {170, 45, 75, 90, 802, 24, 2, 66};
        radixSort(nums);
        System.out.println(Arrays.toString(nums));
    }
}`,
  },

  "dutch-national-flag": {
    python: `def sort_colors(nums):
    # [0..low-1]=0, [low..mid-1]=1, [high+1..n-1]=2
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
    return nums

if __name__ == "__main__":
    arr = [2, 0, 2, 1, 1, 0]
    print("Partitioned:", sort_colors(arr))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void sortColors(vector<int>& nums) {
    int low = 0, mid = 0, high = (int)nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) swap(nums[low++], nums[mid++]);
        else if (nums[mid] == 1) mid++;
        else swap(nums[mid], nums[high--]);
    }
}

int main() {
    vector<int> arr = {2, 0, 2, 1, 1, 0};
    sortColors(arr);
    for (int x : arr) cout << x << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static void sortColors(int[] nums) {
        int low = 0, mid = 0, high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                int t = nums[low]; nums[low++] = nums[mid]; nums[mid++] = t;
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                int t = nums[mid]; nums[mid] = nums[high]; nums[high--] = t;
            }
        }
    }

    public static void main(String[] args) {
        int[] arr = {2, 0, 2, 1, 1, 0};
        sortColors(arr);
        System.out.println(Arrays.toString(arr));
    }
}`,
  },

  quickselect: {
    python: `def partition(nums, low, high):
    pivot = nums[high]
    i = low
    for j in range(low, high):
        if nums[j] <= pivot:
            nums[i], nums[j] = nums[j], nums[i]
            i += 1
    nums[i], nums[high] = nums[high], nums[i]
    return i

def quickselect(nums, k):
    # Find kth smallest (1-indexed) in O(n) average time
    target = k - 1
    low, high = 0, len(nums) - 1
    while low <= high:
        p = partition(nums, low, high)
        if p == target:
            return nums[p]
        if p < target:
            low = p + 1
        else:
            high = p - 1
    return -1

if __name__ == "__main__":
    arr = [7, 10, 4, 3, 20, 15]
    print("3rd smallest:", quickselect(arr, 3))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

int partitionArr(vector<int>& nums, int low, int high) {
    int pivot = nums[high], i = low;
    for (int j = low; j < high; j++) {
        if (nums[j] <= pivot) swap(nums[i++], nums[j]);
    }
    swap(nums[i], nums[high]);
    return i;
}

int quickselect(vector<int>& nums, int k) {
    int target = k - 1, low = 0, high = (int)nums.size() - 1;
    while (low <= high) {
        int p = partitionArr(nums, low, high);
        if (p == target) return nums[p];
        if (p < target) low = p + 1;
        else high = p - 1;
    }
    return -1;
}

int main() {
    vector<int> arr = {7, 10, 4, 3, 20, 15};
    cout << "3rd smallest: " << quickselect(arr, 3) << endl;
    return 0;
}`,
    java: `public class Main {
    static int partition(int[] nums, int low, int high) {
        int pivot = nums[high], i = low;
        for (int j = low; j < high; j++) {
            if (nums[j] <= pivot) {
                int t = nums[i]; nums[i] = nums[j]; nums[j] = t;
                i++;
            }
        }
        int t = nums[i]; nums[i] = nums[high]; nums[high] = t;
        return i;
    }

    static int quickselect(int[] nums, int k) {
        int target = k - 1, low = 0, high = nums.length - 1;
        while (low <= high) {
            int p = partition(nums, low, high);
            if (p == target) return nums[p];
            if (p < target) low = p + 1;
            else high = p - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {7, 10, 4, 3, 20, 15};
        System.out.println("3rd smallest: " + quickselect(arr, 3));
    }
}`,
  },

  "linear-search": {
    python: `def linear_search(arr, target):
    for idx, val in enumerate(arr):
        if val == target:
            return idx
    return -1

if __name__ == "__main__":
    nums = [14, 27, 8, 42, 19]
    print("Index of 42:", linear_search(nums, 42))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int>& arr, int target) {
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}

int main() {
    vector<int> nums = {14, 27, 8, 42, 19};
    cout << "Index of 42: " << linearSearch(nums, 42) << endl;
    return 0;
}`,
    java: `public class Main {
    static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {14, 27, 8, 42, 19};
        System.out.println("Index of 42: " + linearSearch(nums, 42));
    }
}`,
  },

  "binary-search": {
    python: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

if __name__ == "__main__":
    nums = [3, 9, 14, 27, 35, 42, 58]
    print("Index of 35:", binary_search(nums, 35))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> nums = {3, 9, 14, 27, 35, 42, 58};
    cout << "Index of 35: " << binarySearch(nums, 35) << endl;
    return 0;
}`,
    java: `public class Main {
    static int binarySearch(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {3, 9, 14, 27, 35, 42, 58};
        System.out.println("Index of 35: " + binarySearch(nums, 35));
    }
}`,
  },

  "jump-search": {
    python: `import math

def jump_search(arr, target):
    n = len(arr)
    step = int(math.sqrt(n))
    prev = 0
    # Jump forward in blocks of sqrt(n)
    while prev < n and arr[min(step, n) - 1] < target:
        prev = step
        step += int(math.sqrt(n))
        if prev >= n:
            return -1
    # Linear scan inside the candidate block
    for i in range(prev, min(step, n)):
        if arr[i] == target:
            return i
    return -1

if __name__ == "__main__":
    nums = [1, 3, 5, 7, 9, 13, 18, 21, 29]
    print("Index of 18:", jump_search(nums, 18))`,
    cpp: `#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
using namespace std;

int jumpSearch(const vector<int>& arr, int target) {
    int n = arr.size(), step = sqrt(n), prev = 0;
    while (prev < n && arr[min(step, n) - 1] < target) {
        prev = step;
        step += sqrt(n);
        if (prev >= n) return -1;
    }
    for (int i = prev; i < min(step, n); i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}

int main() {
    vector<int> nums = {1, 3, 5, 7, 9, 13, 18, 21, 29};
    cout << "Index of 18: " << jumpSearch(nums, 18) << endl;
    return 0;
}`,
    java: `public class Main {
    static int jumpSearch(int[] arr, int target) {
        int n = arr.length, step = (int) Math.sqrt(n), prev = 0;
        while (prev < n && arr[Math.min(step, n) - 1] < target) {
            prev = step;
            step += (int) Math.sqrt(n);
            if (prev >= n) return -1;
        }
        for (int i = prev; i < Math.min(step, n); i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {1, 3, 5, 7, 9, 13, 18, 21, 29};
        System.out.println("Index of 18: " + jumpSearch(nums, 18));
    }
}`,
  },

  "interpolation-search": {
    python: `def interpolation_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high and arr[low] <= target <= arr[high]:
        if low == high:
            return low if arr[low] == target else -1
        # Estimate position proportionally for uniformly distributed values
        pos = low + ((target - arr[low]) * (high - low)) // (arr[high] - arr[low])
        if arr[pos] == target:
            return pos
        if arr[pos] < target:
            low = pos + 1
        else:
            high = pos - 1
    return -1

if __name__ == "__main__":
    nums = [10, 20, 30, 40, 50, 60, 70, 80]
    print("Index of 50:", interpolation_search(nums, 50))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int interpolationSearch(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (low == high) return arr[low] == target ? low : -1;
        int pos = low + ((long long)(target - arr[low]) * (high - low)) / (arr[high] - arr[low]);
        if (arr[pos] == target) return pos;
        if (arr[pos] < target) low = pos + 1;
        else high = pos - 1;
    }
    return -1;
}

int main() {
    vector<int> nums = {10, 20, 30, 40, 50, 60, 70, 80};
    cout << "Index of 50: " << interpolationSearch(nums, 50) << endl;
    return 0;
}`,
    java: `public class Main {
    static int interpolationSearch(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high && target >= arr[low] && target <= arr[high]) {
            if (low == high) return arr[low] == target ? low : -1;
            int pos = low + (int) (((long) (target - arr[low]) * (high - low)) / (arr[high] - arr[low]));
            if (arr[pos] == target) return pos;
            if (arr[pos] < target) low = pos + 1;
            else high = pos - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {10, 20, 30, 40, 50, 60, 70, 80};
        System.out.println("Index of 50: " + interpolationSearch(nums, 50));
    }
}`,
  },

  "sliding-window": {
    python: `def max_sum_subarray_k(nums, k):
    window_sum = sum(nums[:k])
    best = window_sum
    # Slide the window: add entering element, subtract leaving element
    for right in range(k, len(nums)):
        window_sum += nums[right] - nums[right - k]
        best = max(best, window_sum)
    return best

if __name__ == "__main__":
    arr = [2, 1, 5, 1, 3, 2]
    print("Max sum of size 3:", max_sum_subarray_k(arr, 3))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxSumSubarrayK(const vector<int>& nums, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += nums[i];
    int best = windowSum;
    for (int right = k; right < (int)nums.size(); right++) {
        windowSum += nums[right] - nums[right - k];
        best = max(best, windowSum);
    }
    return best;
}

int main() {
    vector<int> arr = {2, 1, 5, 1, 3, 2};
    cout << "Max sum of size 3: " << maxSumSubarrayK(arr, 3) << endl;
    return 0;
}`,
    java: `public class Main {
    static int maxSumSubarrayK(int[] nums, int k) {
        int windowSum = 0;
        for (int i = 0; i < k; i++) windowSum += nums[i];
        int best = windowSum;
        for (int right = k; right < nums.length; right++) {
            windowSum += nums[right] - nums[right - k];
            best = Math.max(best, windowSum);
        }
        return best;
    }

    public static void main(String[] args) {
        int[] arr = {2, 1, 5, 1, 3, 2};
        System.out.println("Max sum of size 3: " + maxSumSubarrayK(arr, 3));
    }
}`,
  },

  "two-pointers": {
    python: `def two_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        curr = nums[left] + nums[right]
        if curr == target:
            return (left, right)
        if curr < target:
            left += 1
        else:
            right -= 1
    return (-1, -1)

if __name__ == "__main__":
    arr = [2, 7, 11, 15]
    print("Indices for 9:", two_sum_sorted(arr, 9))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

pair<int, int> twoSumSorted(const vector<int>& nums, int target) {
    int left = 0, right = (int)nums.size() - 1;
    while (left < right) {
        int sum = nums[left] + nums[right];
        if (sum == target) return {left, right};
        if (sum < target) left++;
        else right--;
    }
    return {-1, -1};
}

int main() {
    vector<int> arr = {2, 7, 11, 15};
    auto [i, j] = twoSumSorted(arr, 9);
    cout << "Indices: " << i << ", " << j << endl;
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static int[] twoSumSorted(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left < right) {
            int sum = nums[left] + nums[right];
            if (sum == target) return new int[]{left, right};
            if (sum < target) left++;
            else right--;
        }
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        int[] arr = {2, 7, 11, 15};
        System.out.println(Arrays.toString(twoSumSorted(arr, 9)));
    }
}`,
  },

  "hash-tables": {
    python: `def two_sum(nums, target):
    seen = {}  # value -> index for O(1) complement lookup
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []

if __name__ == "__main__":
    print("Pair indices:", two_sum([2, 7, 11, 15], 9))`,
    cpp: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}

int main() {
    auto res = twoSum({2, 7, 11, 15}, 9);
    cout << res[0] << ", " << res[1] << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) return new int[]{seen.get(need), i};
            seen.put(nums[i], i);
        }
        return new int[]{};
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));
    }
}`,
  },

  "collision-handling": {
    python: `class HashMapChaining:
    def __init__(self, size=7):
        self.buckets = [[] for _ in range(size)]

    def _idx(self, key):
        return hash(key) % len(self.buckets)

    def put(self, key, value):
        bucket = self.buckets[self._idx(key)]
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)
                return
        bucket.append((key, value))

    def get(self, key):
        for k, v in self.buckets[self._idx(key)]:
            if k == key:
                return v
        return None

if __name__ == "__main__":
    hm = HashMapChaining()
    hm.put("alice", 95)
    hm.put("bob", 88)
    print("alice:", hm.get("alice"))`,
    cpp: `#include <iostream>
#include <vector>
#include <list>
#include <string>
using namespace std;

class HashMapChaining {
    vector<list<pair<string, int>>> buckets;
    int idx(const string& key) {
        return hash<string>{}(key) % buckets.size();
    }
public:
    HashMapChaining(int size = 7) : buckets(size) {}
    void put(const string& key, int val) {
        auto& bucket = buckets[idx(key)];
        for (auto& kv : bucket) {
            if (kv.first == key) { kv.second = val; return; }
        }
        bucket.push_back({key, val});
    }
    int get(const string& key) {
        for (auto& kv : buckets[idx(key)]) {
            if (kv.first == key) return kv.second;
        }
        return -1;
    }
};

int main() {
    HashMapChaining hm;
    hm.put("alice", 95);
    cout << "alice: " << hm.get("alice") << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static class Entry {
        String key; int val;
        Entry(String k, int v) { key = k; val = v; }
    }

    static class HashMapChaining {
        List<List<Entry>> buckets;
        HashMapChaining(int size) {
            buckets = new ArrayList<>();
            for (int i = 0; i < size; i++) buckets.add(new LinkedList<>());
        }
        int idx(String key) { return Math.abs(key.hashCode()) % buckets.size(); }
        void put(String key, int val) {
            List<Entry> b = buckets.get(idx(key));
            for (Entry e : b) if (e.key.equals(key)) { e.val = val; return; }
            b.add(new Entry(key, val));
        }
        Integer get(String key) {
            for (Entry e : buckets.get(idx(key))) if (e.key.equals(key)) return e.val;
            return null;
        }
    }

    public static void main(String[] args) {
        HashMapChaining hm = new HashMapChaining(7);
        hm.put("alice", 95);
        System.out.println("alice: " + hm.get("alice"));
    }
}`,
  },

  kmp: {
    python: `def build_lps(pattern):
    lps = [0] * len(pattern)
    length = 0
    i = 1
    while i < len(pattern):
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        elif length != 0:
            length = lps[length - 1]
        else:
            lps[i] = 0
            i += 1
    return lps

def kmp_search(text, pattern):
    lps = build_lps(pattern)
    matches = []
    i = j = 0
    while i < len(text):
        if text[i] == pattern[j]:
            i += 1
            j += 1
            if j == len(pattern):
                matches.append(i - j)
                j = lps[j - 1]
        elif j != 0:
            j = lps[j - 1]
        else:
            i += 1
    return matches

if __name__ == "__main__":
    print("Matches:", kmp_search("ABABDABACDABABCABAB", "ABABCABAB"))`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

vector<int> buildLPS(const string& pat) {
    vector<int> lps(pat.size(), 0);
    for (int i = 1, len = 0; i < (int)pat.size(); ) {
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len != 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    return lps;
}

vector<int> kmpSearch(const string& text, const string& pat) {
    vector<int> lps = buildLPS(pat), matches;
    for (int i = 0, j = 0; i < (int)text.size(); ) {
        if (text[i] == pat[j]) { i++; j++; }
        if (j == (int)pat.size()) {
            matches.push_back(i - j);
            j = lps[j - 1];
        } else if (i < (int)text.size() && text[i] != pat[j]) {
            if (j != 0) j = lps[j - 1];
            else i++;
        }
    }
    return matches;
}

int main() {
    for (int idx : kmpSearch("ABABDABACDABABCABAB", "ABABCABAB"))
        cout << "Match at " << idx << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int[] buildLPS(String pat) {
        int[] lps = new int[pat.length()];
        int i = 1, len = 0;
        while (i < pat.length()) {
            if (pat.charAt(i) == pat.charAt(len)) lps[i++] = ++len;
            else if (len != 0) len = lps[len - 1];
            else lps[i++] = 0;
        }
        return lps;
    }

    static List<Integer> kmpSearch(String text, String pat) {
        int[] lps = buildLPS(pat);
        List<Integer> matches = new ArrayList<>();
        int i = 0, j = 0;
        while (i < text.length()) {
            if (text.charAt(i) == pat.charAt(j)) { i++; j++; }
            if (j == pat.length()) {
                matches.add(i - j);
                j = lps[j - 1];
            } else if (i < text.length() && text.charAt(i) != pat.charAt(j)) {
                if (j != 0) j = lps[j - 1];
                else i++;
            }
        }
        return matches;
    }

    public static void main(String[] args) {
        System.out.println("Matches: " + kmpSearch("ABABDABACDABABCABAB", "ABABCABAB"));
    }
}`,
  },

  "rabin-karp": {
    python: `def rabin_karp(text, pattern, base=256, mod=101):
    m, n = len(pattern), len(text)
    if m > n:
        return []
    h = pow(base, m - 1, mod)
    p_hash = t_hash = 0
    for i in range(m):
        p_hash = (base * p_hash + ord(pattern[i])) % mod
        t_hash = (base * t_hash + ord(text[i])) % mod

    matches = []
    for i in range(n - m + 1):
        if p_hash == t_hash and text[i:i + m] == pattern:
            matches.append(i)
        if i < n - m:
            t_hash = (base * (t_hash - ord(text[i]) * h) + ord(text[i + m])) % mod
    return matches

if __name__ == "__main__":
    print("Matches:", rabin_karp("GEEKS FOR GEEKS", "GEEK"))`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

vector<int> rabinKarp(const string& text, const string& pat, int base = 256, int mod = 101) {
    int m = pat.size(), n = text.size();
    vector<int> matches;
    if (m > n) return matches;
    int h = 1, pHash = 0, tHash = 0;
    for (int i = 0; i < m - 1; i++) h = (h * base) % mod;
    for (int i = 0; i < m; i++) {
        pHash = (base * pHash + pat[i]) % mod;
        tHash = (base * tHash + text[i]) % mod;
    }
    for (int i = 0; i <= n - m; i++) {
        if (pHash == tHash && text.substr(i, m) == pat) matches.push_back(i);
        if (i < n - m) {
            tHash = (base * (tHash - text[i] * h) + text[i + m]) % mod;
            if (tHash < 0) tHash += mod;
        }
    }
    return matches;
}

int main() {
    for (int idx : rabinKarp("GEEKS FOR GEEKS", "GEEK"))
        cout << "Match at " << idx << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static List<Integer> rabinKarp(String text, String pat) {
        int m = pat.length(), n = text.length(), base = 256, mod = 101;
        List<Integer> matches = new ArrayList<>();
        if (m > n) return matches;
        int h = 1, pHash = 0, tHash = 0;
        for (int i = 0; i < m - 1; i++) h = (h * base) % mod;
        for (int i = 0; i < m; i++) {
            pHash = (base * pHash + pat.charAt(i)) % mod;
            tHash = (base * tHash + text.charAt(i)) % mod;
        }
        for (int i = 0; i <= n - m; i++) {
            if (pHash == tHash && text.substring(i, i + m).equals(pat)) matches.add(i);
            if (i < n - m) {
                tHash = (base * (tHash - text.charAt(i) * h) + text.charAt(i + m)) % mod;
                if (tHash < 0) tHash += mod;
            }
        }
        return matches;
    }

    public static void main(String[] args) {
        System.out.println("Matches: " + rabinKarp("GEEKS FOR GEEKS", "GEEK"));
    }
}`,
  },

  "bit-manipulation": {
    python: `def single_number(nums):
    # x ^ x = 0 and x ^ 0 = x, so pairs cancel out
    ans = 0
    for x in nums:
        ans ^= x
    return ans

def count_set_bits(n):
    # Brian Kernighan's trick: n & (n - 1) clears lowest set bit
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count

if __name__ == "__main__":
    print("Single number:", single_number([4, 1, 2, 1, 2]))
    print("Set bits in 13:", count_set_bits(13))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int singleNumber(const vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}

int countSetBits(int n) {
    int count = 0;
    while (n) {
        n &= (n - 1);
        count++;
    }
    return count;
}

int main() {
    cout << "Single: " << singleNumber({4, 1, 2, 1, 2}) << endl;
    cout << "Set bits in 13: " << countSetBits(13) << endl;
    return 0;
}`,
    java: `public class Main {
    static int singleNumber(int[] nums) {
        int ans = 0;
        for (int x : nums) ans ^= x;
        return ans;
    }

    static int countSetBits(int n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println("Single: " + singleNumber(new int[]{4, 1, 2, 1, 2}));
        System.out.println("Set bits in 13: " + countSetBits(13));
    }
}`,
  },
};
