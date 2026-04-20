export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  starterCode: string;
  answerCode: string;
  testCases: TestCase[];
}

export interface TestCase {
  input?: string;
  expectedOutput: string;
  checkFunction?: string;
}

export const pythonBasicsProblems: Problem[] = [
  {
    id: 'python-basics-1',
    title: '计算两个数的和',
    description: '编写一个函数，接受两个数字作为参数，返回它们的和。',
    difficulty: 'easy',
    starterCode: `def add(a, b):
    # 在这里编写你的代码
    pass

# 测试代码
print(add(3, 5))`,
    answerCode: `def add(a, b):
    return a + b

# 测试代码
print(add(3, 5))`,
    testCases: [
      {
        input: 'print(add(3, 5))',
        expectedOutput: '8'
      },
      {
        input: 'print(add(10, -3))',
        expectedOutput: '7'
      }
    ]
  },
  {
    id: 'python-basics-2',
    title: '判断是否为偶数',
    description: '编写一个函数，判断一个整数是否为偶数，返回True或False。',
    difficulty: 'easy',
    starterCode: `def is_even(n):
    # 在这里编写你的代码
    pass

# 测试代码
print(is_even(4))
print(is_even(7))`,
    answerCode: `def is_even(n):
    return n % 2 == 0

# 测试代码
print(is_even(4))
print(is_even(7))`,
    testCases: [
      {
        input: 'print(is_even(4))',
        expectedOutput: 'True'
      },
      {
        input: 'print(is_even(7))',
        expectedOutput: 'False'
      }
    ]
  },
  {
    id: 'python-basics-3',
    title: '列表求和',
    description: '编写一个函数，计算一个数字列表的总和。',
    difficulty: 'medium',
    starterCode: `def sum_list(numbers):
    # 在这里编写你的代码
    pass

# 测试代码
print(sum_list([1, 2, 3, 4, 5]))
print(sum_list([-1, 0, 1]))`,
    answerCode: `def sum_list(numbers):
    total = 0
    for num in numbers:
        total += num
    return total

# 测试代码
print(sum_list([1, 2, 3, 4, 5]))
print(sum_list([-1, 0, 1]))`,
    testCases: [
      {
        input: 'print(sum_list([1, 2, 3, 4, 5]))',
        expectedOutput: '15'
      },
      {
        input: 'print(sum_list([-1, 0, 1]))',
        expectedOutput: '0'
      }
    ]
  },
  {
    id: 'python-basics-4',
    title: '斐波那契数列',
    description: '编写一个函数，返回斐波那契数列的前n项。',
    difficulty: 'hard',
    starterCode: `def fibonacci(n):
    # 在这里编写你的代码
    pass

# 测试代码
print(fibonacci(5))`,
    answerCode: `def fibonacci(n):
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    elif n == 2:
        return [0, 1]
    
    fib = [0, 1]
    for i in range(2, n):
        fib.append(fib[i-1] + fib[i-2])
    return fib

# 测试代码
print(fibonacci(5))`,
    testCases: [
      {
        input: 'print(fibonacci(5))',
        expectedOutput: '[0, 1, 1, 2, 3]'
      }
    ]
  },
  {
    id: 'python-basics-5',
    title: '阶乘计算',
    description: '编写一个函数，计算给定正整数的阶乘。',
    difficulty: 'easy',
    starterCode: `def factorial(n):
    # 在这里编写你的代码
    pass

# 测试代码
print(factorial(5))
print(factorial(0))`,
    answerCode: `def factorial(n):
    if n == 0 or n == 1:
        return 1
    result = 1
    for i in range(2, n+1):
        result *= i
    return result

# 测试代码
print(factorial(5))
print(factorial(0))`,
    testCases: [
      {
        input: 'print(factorial(5))',
        expectedOutput: '120'
      },
      {
        input: 'print(factorial(0))',
        expectedOutput: '1'
      }
    ]
  },
  {
    id: 'python-basics-6',
    title: '判断素数',
    description: '编写一个函数，判断给定的正整数是否为素数。',
    difficulty: 'medium',
    starterCode: `def is_prime(n):
    # 在这里编写你的代码
    pass

# 测试代码
print(is_prime(17))
print(is_prime(15))`,
    answerCode: `def is_prime(n):
    if n <= 1:
        return False
    if n <= 3:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True

# 测试代码
print(is_prime(17))
print(is_prime(15))`,
    testCases: [
      {
        input: 'print(is_prime(17))',
        expectedOutput: 'True'
      },
      {
        input: 'print(is_prime(15))',
        expectedOutput: 'False'
      }
    ]
  },
  {
    id: 'python-basics-7',
    title: '列表去重',
    description: '编写一个函数，去除列表中的重复元素，保持原有顺序。',
    difficulty: 'medium',
    starterCode: `def remove_duplicates(lst):
    # 在这里编写你的代码
    pass

# 测试代码
print(remove_duplicates([1, 2, 3, 2, 1, 4]))`,
    answerCode: `def remove_duplicates(lst):
    seen = set()
    result = []
    for item in lst:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result

# 测试代码
print(remove_duplicates([1, 2, 3, 2, 1, 4]))`,
    testCases: [
      {
        input: 'print(remove_duplicates([1, 2, 3, 2, 1, 4]))',
        expectedOutput: '[1, 2, 3, 4]'
      }
    ]
  },
  {
    id: 'python-basics-8',
    title: '字符串反转',
    description: '编写一个函数，反转输入的字符串。',
    difficulty: 'easy',
    starterCode: `def reverse_string(s):
    # 在这里编写你的代码
    pass

# 测试代码
print(reverse_string('Python'))`,
    answerCode: `def reverse_string(s):
    return s[::-1]

# 测试代码
print(reverse_string('Python'))`,
    testCases: [
      {
        input: 'print(reverse_string(\"Python\"))',
        expectedOutput: 'nohtyP'
      }
    ]
  },
  {
    id: 'python-basics-9',
    title: '回文判断',
    description: '编写一个函数，判断给定的字符串是否为回文。',
    difficulty: 'easy',
    starterCode: `def is_palindrome(s):
    # 在这里编写你的代码
    pass

# 测试代码
print(is_palindrome('radar'))
print(is_palindrome('hello'))`,
    answerCode: `def is_palindrome(s):
    cleaned = ''.join(char.lower() for char in s if char.isalnum())
    return cleaned == cleaned[::-1]

# 测试代码
print(is_palindrome('radar'))
print(is_palindrome('hello'))`,
    testCases: [
      {
        input: 'print(is_palindrome(\"radar\"))',
        expectedOutput: 'True'
      },
      {
        input: 'print(is_palindrome(\"hello\"))',
        expectedOutput: 'False'
      }
    ]
  },
  {
    id: 'python-basics-10',
    title: '字典合并',
    description: '编写一个函数，合并两个字典，后面的字典会覆盖前面的键。',
    difficulty: 'medium',
    starterCode: `def merge_dicts(dict1, dict2):
    # 在这里编写你的代码
    pass

# 测试代码
a = {'x': 1, 'y': 2}
b = {'y': 3, 'z': 4}
print(merge_dicts(a, b))`,
    answerCode: `def merge_dicts(dict1, dict2):
    result = dict1.copy()
    result.update(dict2)
    return result

# 测试代码
a = {'x': 1, 'y': 2}
b = {'y': 3, 'z': 4}
print(merge_dicts(a, b))`,
    testCases: [
      {
        input: '',
        expectedOutput: "{'x': 1, 'y': 3, 'z': 4}"
      }
    ]
  },
  {
    id: 'python-basics-11',
    title: '列表平均值',
    description: '编写一个函数，计算列表中所有数字的平均值。',
    difficulty: 'easy',
    starterCode: `def average(numbers):
    # 在这里编写你的代码
    pass

# 测试代码
print(average([1, 2, 3, 4, 5]))`,
    answerCode: `def average(numbers):
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)

# 测试代码
print(average([1, 2, 3, 4, 5]))`,
    testCases: [
      {
        input: 'print(average([1, 2, 3, 4, 5]))',
        expectedOutput: '3.0'
      }
    ]
  },
  {
    id: 'python-basics-12',
    title: '最大公约数',
    description: '编写一个函数，计算两个正整数的最大公约数。',
    difficulty: 'hard',
    starterCode: `def gcd(a, b):
    # 在这里编写你的代码
    pass

# 测试代码
print(gcd(48, 18))`,
    answerCode: `def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

# 测试代码
print(gcd(48, 18))`,
    testCases: [
      {
        input: 'print(gcd(48, 18))',
        expectedOutput: '6'
      }
    ]
  }
];

export const numpyProblems: Problem[] = [
  {
    id: 'numpy-1',
    title: '创建NumPy数组',
    description: '使用NumPy创建一个1到10的数组。',
    difficulty: 'easy',
    starterCode: `import numpy as np

# 在这里编写你的代码
arr = np.array([1, 2, 3])

print(arr)`,
    answerCode: `import numpy as np

# 在这里编写你的代码
arr = np.arange(1, 11)

print(arr)`,
    testCases: [
      {
        input: '',
        expectedOutput: '[ 1  2  3  4  5  6  7  8  9 10]'
      }
    ]
  },
  {
    id: 'numpy-2',
    title: '数组运算',
    description: '创建两个数组，并计算它们的点积。',
    difficulty: 'medium',
    starterCode: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

# 在这里编写你的代码
result = 0

print(result)`,
    answerCode: `import numpy as np

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

# 在这里编写你的代码
result = np.dot(a, b)

print(result)`,
    testCases: [
      {
        input: '',
        expectedOutput: '32'
      }
    ]
  },
  {
    id: 'numpy-3',
    title: '矩阵操作',
    description: '创建一个3x3的单位矩阵，并计算它的转置。',
    difficulty: 'medium',
    starterCode: `import numpy as np

# 在这里编写你的代码
matrix = np.eye(3)

print(matrix)`,
    answerCode: `import numpy as np

# 在这里编写你的代码
matrix = np.eye(3)
transposed = matrix.T

print("原始矩阵:")
print(matrix)
print("\n转置矩阵:")
print(transposed)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'numpy-4',
    title: '数组索引和切片',
    description: '从二维数组中提取第二行和第三列的元素。',
    difficulty: 'easy',
    starterCode: `import numpy as np

arr = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])

# 在这里编写你的代码
second_row = arr[0]
third_col = arr[:, 0]

print("第二行:", second_row)
print("第三列:", third_col)`,
    answerCode: `import numpy as np

arr = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])

# 在这里编写你的代码
second_row = arr[1]
third_col = arr[:, 2]

print("第二行:", second_row)
print("第三列:", third_col)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'numpy-5',
    title: '数组统计',
    description: '计算数组的平均值、标准差和中位数。',
    difficulty: 'medium',
    starterCode: `import numpy as np

arr = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])

# 在这里编写你的代码
mean_val = 0
std_val = 0
median_val = 0

print("平均值:", mean_val)
print("标准差:", std_val)
print("中位数:", median_val)`,
    answerCode: `import numpy as np

arr = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])

# 在这里编写你的代码
mean_val = np.mean(arr)
std_val = np.std(arr)
median_val = np.median(arr)

print("平均值:", mean_val)
print("标准差:", std_val)
print("中位数:", median_val)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'numpy-6',
    title: '随机数生成',
    description: '生成5个服从正态分布的随机数，并设置随机种子为42。',
    difficulty: 'medium',
    starterCode: `import numpy as np

# 在这里编写你的代码
np.random.seed(0)
random_nums = np.random.rand(5)

print(random_nums)`,
    answerCode: `import numpy as np

# 在这里编写你的代码
np.random.seed(42)
random_nums = np.random.randn(5)

print(random_nums)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'numpy-7',
    title: '数组形状变换',
    description: '将一维数组转换为3x4的二维数组。',
    difficulty: 'easy',
    starterCode: `import numpy as np

arr = np.arange(1, 13)

# 在这里编写你的代码
reshaped = arr.reshape(4, 3)

print(reshaped)`,
    answerCode: `import numpy as np

arr = np.arange(1, 13)

# 在这里编写你的代码
reshaped = arr.reshape(3, 4)

print(reshaped)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'numpy-8',
    title: '数组拼接',
    description: '将两个数组沿水平和垂直方向拼接。',
    difficulty: 'medium',
    starterCode: `import numpy as np

a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

# 在这里编写你的代码
horizontal = np.vstack([a, b])
vertical = np.hstack([a, b])

print("水平拼接:")
print(horizontal)
print("\n垂直拼接:")
print(vertical)`,
    answerCode: `import numpy as np

a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

# 在这里编写你的代码
horizontal = np.hstack([a, b])
vertical = np.vstack([a, b])

print("水平拼接:")
print(horizontal)
print("\n垂直拼接:")
print(vertical)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'numpy-9',
    title: '布尔索引',
    description: '使用布尔索引从数组中提取大于5的元素。',
    difficulty: 'medium',
    starterCode: `import numpy as np

arr = np.array([1, 6, 3, 8, 2, 9, 4, 7])

# 在这里编写你的代码
result = arr[arr < 5]

print(result)`,
    answerCode: `import numpy as np

arr = np.array([1, 6, 3, 8, 2, 9, 4, 7])

# 在这里编写你的代码
result = arr[arr > 5]

print(result)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'numpy-10',
    title: '矩阵乘法',
    description: '计算两个矩阵的矩阵乘积。',
    difficulty: 'hard',
    starterCode: `import numpy as np

A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

# 在这里编写你的代码
result = A * B

print(result)`,
    answerCode: `import numpy as np

A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

# 在这里编写你的代码
result = np.matmul(A, B)

print(result)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  }
];

export const pandasProblems: Problem[] = [
  {
    id: 'pandas-1',
    title: '创建DataFrame',
    description: '使用Pandas创建一个包含姓名和年龄的DataFrame。',
    difficulty: 'easy',
    starterCode: `import pandas as pd

data = {
    '姓名': ['张三', '李四', '王五'],
    '年龄': [25, 30, 35]
}

# 在这里编写你的代码
df = pd.DataFrame(data)

print(df)`,
    answerCode: `import pandas as pd

data = {
    '姓名': ['张三', '李四', '王五'],
    '年龄': [25, 30, 35]
}

# 在这里编写你的代码
df = pd.DataFrame(data)

print(df)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'pandas-2',
    title: '数据筛选',
    description: '从DataFrame中筛选出年龄大于30的行。',
    difficulty: 'medium',
    starterCode: `import pandas as pd

data = {
    '姓名': ['张三', '李四', '王五', '赵六'],
    '年龄': [25, 30, 35, 40]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
filtered_df = df

print(filtered_df)`,
    answerCode: `import pandas as pd

data = {
    '姓名': ['张三', '李四', '王五', '赵六'],
    '年龄': [25, 30, 35, 40]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
filtered_df = df[df['年龄'] > 30]

print(filtered_df)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'pandas-3',
    title: '分组统计',
    description: '对数据进行分组，并计算每组的平均年龄。',
    difficulty: 'hard',
    starterCode: `import pandas as pd

data = {
    '部门': ['技术', '技术', '销售', '销售', '销售'],
    '姓名': ['张三', '李四', '王五', '赵六', '钱七'],
    '年龄': [25, 30, 35, 40, 38]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
result = df

print(result)`,
    answerCode: `import pandas as pd

data = {
    '部门': ['技术', '技术', '销售', '销售', '销售'],
    '姓名': ['张三', '李四', '王五', '赵六', '钱七'],
    '年龄': [25, 30, 35, 40, 38]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
result = df.groupby('部门')['年龄'].mean()

print(result)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'pandas-4',
    title: '数据排序',
    description: '将DataFrame按照年龄降序排序。',
    difficulty: 'easy',
    starterCode: `import pandas as pd

data = {
    '姓名': ['张三', '李四', '王五', '赵六'],
    '年龄': [25, 30, 35, 40]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
sorted_df = df.sort_values('年龄')

print(sorted_df)`,
    answerCode: `import pandas as pd

data = {
    '姓名': ['张三', '李四', '王五', '赵六'],
    '年龄': [25, 30, 35, 40]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
sorted_df = df.sort_values('年龄', ascending=False)

print(sorted_df)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'pandas-5',
    title: '数据清洗',
    description: '删除DataFrame中含有缺失值的行。',
    difficulty: 'medium',
    starterCode: `import pandas as pd
import numpy as np

data = {
    '姓名': ['张三', '李四', np.nan, '赵六'],
    '年龄': [25, np.nan, 35, 40]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
cleaned_df = df.fillna(0)

print(cleaned_df)`,
    answerCode: `import pandas as pd
import numpy as np

data = {
    '姓名': ['张三', '李四', np.nan, '赵六'],
    '年龄': [25, np.nan, 35, 40]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
cleaned_df = df.dropna()

print(cleaned_df)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'pandas-6',
    title: '数据合并',
    description: '使用merge方法合并两个DataFrame。',
    difficulty: 'medium',
    starterCode: `import pandas as pd

df1 = pd.DataFrame({'姓名': ['张三', '李四', '王五'], '年龄': [25, 30, 35]})
df2 = pd.DataFrame({'姓名': ['张三', '李四', '赵六'], '部门': ['技术', '销售', '财务']})

# 在这里编写你的代码
merged_df = pd.concat([df1, df2], axis=1)

print(merged_df)`,
    answerCode: `import pandas as pd

df1 = pd.DataFrame({'姓名': ['张三', '李四', '王五'], '年龄': [25, 30, 35]})
df2 = pd.DataFrame({'姓名': ['张三', '李四', '赵六'], '部门': ['技术', '销售', '财务']})

# 在这里编写你的代码
merged_df = pd.merge(df1, df2, on='姓名', how='inner')

print(merged_df)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'pandas-7',
    title: '时间序列处理',
    description: '将日期列转换为datetime类型，并提取月份。',
    difficulty: 'medium',
    starterCode: `import pandas as pd

data = {
    '日期': ['2023-01-15', '2023-02-20', '2023-03-25'],
    '销售额': [1000, 1500, 2000]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
df['月份'] = df['日期'].str[5:7]

print(df)`,
    answerCode: `import pandas as pd

data = {
    '日期': ['2023-01-15', '2023-02-20', '2023-03-25'],
    '销售额': [1000, 1500, 2000]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
df['日期'] = pd.to_datetime(df['日期'])
df['月份'] = df['日期'].dt.month

print(df)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'pandas-8',
    title: '数据透视表',
    description: '创建数据透视表，按部门和性别统计平均年龄。',
    difficulty: 'hard',
    starterCode: `import pandas as pd

data = {
    '部门': ['技术', '技术', '销售', '销售', '技术'],
    '性别': ['男', '女', '男', '女', '男'],
    '年龄': [25, 30, 35, 40, 28]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
pivot_table = df.groupby(['部门', '性别'])['年龄'].mean().unstack()

print(pivot_table)`,
    answerCode: `import pandas as pd

data = {
    '部门': ['技术', '技术', '销售', '销售', '技术'],
    '性别': ['男', '女', '男', '女', '男'],
    '年龄': [25, 30, 35, 40, 28]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
pivot_table = pd.pivot_table(df, values='年龄', index='部门', columns='性别', aggfunc='mean')

print(pivot_table)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'pandas-9',
    title: '数据聚合',
    description: '对DataFrame进行多重聚合计算。',
    difficulty: 'hard',
    starterCode: `import pandas as pd

data = {
    '部门': ['技术', '技术', '销售', '销售', '销售'],
    '销售额': [1000, 1500, 2000, 2500, 3000],
    '利润': [200, 300, 400, 500, 600]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
aggregated = df.groupby('部门').sum()

print(aggregated)`,
    answerCode: `import pandas as pd

data = {
    '部门': ['技术', '技术', '销售', '销售', '销售'],
    '销售额': [1000, 1500, 2000, 2500, 3000],
    '利润': [200, 300, 400, 500, 600]
}

df = pd.DataFrame(data)

# 在这里编写你的代码
aggregated = df.groupby('部门').agg({
    '销售额': ['sum', 'mean', 'max'],
    '利润': ['sum', 'mean', 'max']
})

print(aggregated)`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'pandas-10',
    title: '数据窗口计算',
    description: '计算销售额的7天移动平均值。',
    difficulty: 'hard',
    starterCode: `import pandas as pd
import numpy as np

np.random.seed(42)
data = {
    '日期': pd.date_range('2023-01-01', periods=30),
    '销售额': np.random.randint(1000, 5000, 30)
}

df = pd.DataFrame(data)

# 在这里编写你的代码
df['移动平均'] = df['销售额'].rolling(window=3).mean()

print(df.head(10))`,
    answerCode: `import pandas as pd
import numpy as np

np.random.seed(42)
data = {
    '日期': pd.date_range('2023-01-01', periods=30),
    '销售额': np.random.randint(1000, 5000, 30)
}

df = pd.DataFrame(data)

# 在这里编写你的代码
df['移动平均'] = df['销售额'].rolling(window=7).mean()

print(df.head(10))`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  }
];

export const matplotlibProblems: Problem[] = [
  {
    id: 'matplotlib-1',
    title: '绘制简单折线图',
    description: '使用Matplotlib绘制一个简单的折线图。',
    difficulty: 'easy',
    starterCode: `import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [10, 15, 13, 18, 20]

# 在这里编写你的代码
plt.plot(x, y)
plt.title('简单折线图')
plt.xlabel('X轴')
plt.ylabel('Y轴')
plt.show()`,
    answerCode: `import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [10, 15, 13, 18, 20]

# 在这里编写你的代码
plt.plot(x, y, marker='o', linestyle='-', color='b')
plt.title('简单折线图')
plt.xlabel('X轴')
plt.ylabel('Y轴')
plt.grid(True)
plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: '图表创建成功'
      }
    ]
  },
  {
    id: 'matplotlib-2',
    title: '绘制柱状图',
    description: '使用Matplotlib绘制一个柱状图。',
    difficulty: 'easy',
    starterCode: `import matplotlib.pyplot as plt

categories = ['A', 'B', 'C', 'D']
values = [20, 35, 30, 25]

# 在这里编写你的代码
plt.plot(categories, values)
plt.title('柱状图')
plt.show()`,
    answerCode: `import matplotlib.pyplot as plt

categories = ['A', 'B', 'C', 'D']
values = [20, 35, 30, 25]

# 在这里编写你的代码
plt.bar(categories, values, color=['red', 'green', 'blue', 'yellow'])
plt.title('柱状图')
plt.xlabel('类别')
plt.ylabel('数值')
plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: '图表创建成功'
      }
    ]
  },
  {
    id: 'matplotlib-3',
    title: '绘制散点图',
    description: '使用Matplotlib绘制一个散点图。',
    difficulty: 'easy',
    starterCode: `import matplotlib.pyplot as plt
import numpy as np

x = np.random.rand(50)
y = np.random.rand(50)

# 在这里编写你的代码
plt.plot(x, y)
plt.title('散点图')
plt.show()`,
    answerCode: `import matplotlib.pyplot as plt
import numpy as np

x = np.random.rand(50)
y = np.random.rand(50)
colors = np.random.rand(50)
sizes = 100 * np.random.rand(50)

# 在这里编写你的代码
plt.scatter(x, y, c=colors, s=sizes, alpha=0.7)
plt.title('散点图')
plt.xlabel('X轴')
plt.ylabel('Y轴')
plt.colorbar()
plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: '图表创建成功'
      }
    ]
  },
  {
    id: 'matplotlib-4',
    title: '绘制饼图',
    description: '使用Matplotlib绘制一个饼图。',
    difficulty: 'medium',
    starterCode: `import matplotlib.pyplot as plt

labels = ['苹果', '香蕉', '橙子', '葡萄']
sizes = [30, 25, 20, 25]

# 在这里编写你的代码
plt.bar(labels, sizes)
plt.title('饼图')
plt.show()`,
    answerCode: `import matplotlib.pyplot as plt

labels = ['苹果', '香蕉', '橙子', '葡萄']
sizes = [30, 25, 20, 25]
colors = ['#ff9999', '#66b3ff', '#99ff99', '#ffcc99']
explode = (0.1, 0, 0, 0)

# 在这里编写你的代码
plt.pie(sizes, explode=explode, labels=labels, colors=colors, autopct='%1.1f%%',
        shadow=True, startangle=90)
plt.axis('equal')
plt.title('饼图')
plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: '图表创建成功'
      }
    ]
  },
  {
    id: 'matplotlib-5',
    title: '绘制直方图',
    description: '使用Matplotlib绘制一个直方图。',
    difficulty: 'medium',
    starterCode: `import matplotlib.pyplot as plt
import numpy as np

data = np.random.randn(1000)

# 在这里编写你的代码
plt.plot(data)
plt.title('直方图')
plt.show()`,
    answerCode: `import matplotlib.pyplot as plt
import numpy as np

data = np.random.randn(1000)

# 在这里编写你的代码
plt.hist(data, bins=30, color='skyblue', edgecolor='black', alpha=0.7)
plt.title('直方图')
plt.xlabel('值')
plt.ylabel('频率')
plt.grid(axis='y', alpha=0.3)
plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: '图表创建成功'
      }
    ]
  },
  {
    id: 'matplotlib-6',
    title: '绘制子图',
    description: '使用Matplotlib绘制一个包含多个子图的图形。',
    difficulty: 'medium',
    starterCode: `import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)

# 在这里编写你的代码
plt.plot(x, np.sin(x))
plt.title('子图')
plt.show()`,
    answerCode: `import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)

# 在这里编写你的代码
fig, axes = plt.subplots(2, 2, figsize=(12, 8))

axes[0, 0].plot(x, np.sin(x), color='blue')
axes[0, 0].set_title('正弦波')

axes[0, 1].plot(x, np.cos(x), color='red')
axes[0, 1].set_title('余弦波')

axes[1, 0].plot(x, np.tan(x), color='green')
axes[1, 0].set_title('正切波')
axes[1, 0].set_ylim(-10, 10)

axes[1, 1].plot(x, np.exp(-x/10), color='purple')
axes[1, 1].set_title('指数衰减')

plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: '图表创建成功'
      }
    ]
  }
];

export const advancedAnalyticsProblems: Problem[] = [
  {
    id: 'advanced-1',
    title: '相关分析',
    description: '计算两个变量之间的相关系数并可视化。',
    difficulty: 'medium',
    starterCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
x = np.random.randn(100)
y = 2 * x + np.random.randn(100) * 0.5

# 在这里编写你的代码
correlation = 0
print("相关系数:", correlation)`,
    answerCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
x = np.random.randn(100)
y = 2 * x + np.random.randn(100) * 0.5

# 在这里编写你的代码
correlation = np.corrcoef(x, y)[0, 1]
print("相关系数:", correlation)

plt.scatter(x, y, alpha=0.6)
plt.title(f'散点图 (相关系数: {correlation:.2f})')
plt.xlabel('X')
plt.ylabel('Y')
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'advanced-2',
    title: '时间序列分解',
    description: '对时间序列数据进行分解（趋势、季节、残差）。',
    difficulty: 'hard',
    starterCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 创建模拟时间序列数据
np.random.seed(42)
dates = pd.date_range('2023-01-01', periods=365)
trend = np.linspace(0, 10, 365)
seasonal = 5 * np.sin(np.linspace(0, 8 * np.pi, 365))
residual = np.random.randn(365)
data = trend + seasonal + residual

ts = pd.Series(data, index=dates)

# 在这里编写你的代码
plt.plot(ts)
plt.title('时间序列')
plt.show()`,
    answerCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 创建模拟时间序列数据
np.random.seed(42)
dates = pd.date_range('2023-01-01', periods=365)
trend = np.linspace(0, 10, 365)
seasonal = 5 * np.sin(np.linspace(0, 8 * np.pi, 365))
residual = np.random.randn(365)
data = trend + seasonal + residual

ts = pd.Series(data, index=dates)

# 在这里编写你的代码
fig, axes = plt.subplots(4, 1, figsize=(12, 10))

axes[0].plot(ts)
axes[0].set_title('原始数据')
axes[0].grid(True, alpha=0.3)

axes[1].plot(pd.Series(trend, index=dates))
axes[1].set_title('趋势')
axes[1].grid(True, alpha=0.3)

axes[2].plot(pd.Series(seasonal, index=dates))
axes[2].set_title('季节性')
axes[2].grid(True, alpha=0.3)

axes[3].plot(pd.Series(residual, index=dates))
axes[3].set_title('残差')
axes[3].grid(True, alpha=0.3)

plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'advanced-3',
    title: '数据标准化',
    description: '对数据进行标准化处理（Z-score标准化）。',
    difficulty: 'medium',
    starterCode: `import pandas as pd
import numpy as np

data = pd.DataFrame({
    'A': [10, 20, 30, 40, 50],
    'B': [100, 200, 300, 400, 500]
})

# 在这里编写你的代码
normalized_data = data / 10
print(normalized_data)`,
    answerCode: `import pandas as pd
import numpy as np

data = pd.DataFrame({
    'A': [10, 20, 30, 40, 50],
    'B': [100, 200, 300, 400, 500]
})

# 在这里编写你的代码
normalized_data = (data - data.mean()) / data.std()
print("原始数据:")
print(data)
print("\\n标准化后的数据:")
print(normalized_data)
print("\\n标准化后统计:")
print(normalized_data.describe())`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  }
];

export const mlBasicsProblems: Problem[] = [
  {
    id: 'ml-1',
    title: '线性回归',
    description: '实现简单的线性回归模型。',
    difficulty: 'hard',
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

# 创建模拟数据
np.random.seed(42)
X = np.random.rand(100, 1) * 10
y = 2 * X + 1 + np.random.randn(100, 1) * 2

# 在这里编写你的代码
plt.scatter(X, y)
plt.show()`,
    answerCode: `import numpy as np
import matplotlib.pyplot as plt

# 创建模拟数据
np.random.seed(42)
X = np.random.rand(100, 1) * 10
y = 2 * X + 1 + np.random.randn(100, 1) * 2

# 在这里编写你的代码
X_b = np.c_[np.ones((100, 1)), X]
theta_best = np.linalg.inv(X_b.T.dot(X_b)).dot(X_b.T).dot(y)

print("theta0 (截距):", theta_best[0][0])
print("theta1 (斜率):", theta_best[1][0])

# 预测
X_new = np.array([[0], [10]])
X_new_b = np.c_[np.ones((2, 1)), X_new]
y_predict = X_new_b.dot(theta_best)

plt.scatter(X, y, alpha=0.6, label='数据点')
plt.plot(X_new, y_predict, 'r-', linewidth=2, label='回归线')
plt.xlabel('X')
plt.ylabel('y')
plt.title('线性回归')
plt.legend()
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'ml-2',
    title: '逻辑回归（概念）',
    description: '理解逻辑回归的Sigmoid函数。',
    difficulty: 'medium',
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

# 在这里编写你的代码
x = np.linspace(-10, 10, 100)
y = x
plt.plot(x, y)
plt.show()`,
    answerCode: `import numpy as np
import matplotlib.pyplot as plt

# 在这里编写你的代码
def sigmoid(z):
    return 1 / (1 + np.exp(-z))

x = np.linspace(-10, 10, 100)
y = sigmoid(x)

plt.plot(x, y, 'b-', linewidth=2)
plt.axhline(y=0.5, color='r', linestyle='--', label='决策边界')
plt.axvline(x=0, color='k', linestyle=':', alpha=0.3)
plt.xlabel('z')
plt.ylabel('sigmoid(z)')
plt.title('Sigmoid函数')
plt.legend()
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()

print("sigmoid(0) =", sigmoid(0))
print("sigmoid(5) =", sigmoid(5))
print("sigmoid(-5) =", sigmoid(-5))`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  }
];

export const advancedVizProblems: Problem[] = [
  {
    id: 'adv-viz-1',
    title: '热力图',
    description: '绘制相关性热力图。',
    difficulty: 'medium',
    starterCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
data = pd.DataFrame({
    'A': np.random.randn(100),
    'B': np.random.randn(100) * 2 + 1,
    'C': np.random.randn(100) * 0.5 + 2,
    'D': np.random.randn(100) * 3 - 1
})

# 在这里编写你的代码
corr_matrix = data.corr()
print(corr_matrix)`,
    answerCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
data = pd.DataFrame({
    'A': np.random.randn(100),
    'B': np.random.randn(100) * 2 + 1,
    'C': np.random.randn(100) * 0.5 + 2,
    'D': np.random.randn(100) * 3 - 1
})

# 在这里编写你的代码
corr_matrix = data.corr()

plt.figure(figsize=(10, 8))
im = plt.imshow(corr_matrix, cmap='coolwarm', aspect='auto')

plt.colorbar(im, label='相关系数')
plt.xticks(range(len(corr_matrix.columns)), corr_matrix.columns)
plt.yticks(range(len(corr_matrix.columns)), corr_matrix.columns)
plt.title('相关性热力图')

for i in range(len(corr_matrix)):
    for j in range(len(corr_matrix)):
        plt.text(j, i, f'{corr_matrix.iloc[i, j]:.2f}', 
                ha='center', va='center', color='black')

plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  },
  {
    id: 'adv-viz-2',
    title: '箱线图',
    description: '绘制多个变量的箱线图。',
    difficulty: 'medium',
    starterCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
data = pd.DataFrame({
    '组1': np.random.randn(100),
    '组2': np.random.randn(100) + 1,
    '组3': np.random.randn(100) - 1,
    '组4': np.random.randn(100) * 2
})

# 在这里编写你的代码
data.plot()
plt.show()`,
    answerCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
data = pd.DataFrame({
    '组1': np.random.randn(100),
    '组2': np.random.randn(100) + 1,
    '组3': np.random.randn(100) - 1,
    '组4': np.random.randn(100) * 2
})

# 在这里编写你的代码
plt.figure(figsize=(12, 6))
boxplot = plt.boxplot([data[col] for col in data.columns], 
                     labels=data.columns,
                     patch_artist=True,
                     medianprops={'color': 'red'})

colors = ['#ff9999', '#66b3ff', '#99ff99', '#ffcc99']
for patch, color in zip(boxplot['boxes'], colors):
    patch.set_facecolor(color)
    patch.set_alpha(0.7)

plt.title('箱线图')
plt.ylabel('值')
plt.grid(axis='y', alpha=0.3)
plt.tight_layout()
plt.show()

print("描述统计:")
print(data.describe())`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  }
];

export const comprehensiveProblems: Problem[] = [
  {
    id: 'comprehensive-1',
    title: '数据分析综合练习',
    description: '综合运用NumPy、Pandas和Matplotlib完成一次简单的数据分析。',
    difficulty: 'hard',
    starterCode: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# 生成模拟数据
np.random.seed(42)
data = {
    '日期': pd.date_range('2023-01-01', periods=30),
    '销售额': np.random.randint(1000, 5000, 30),
    '访问量': np.random.randint(100, 500, 30)
}

df = pd.DataFrame(data)

# 在这里编写你的分析代码
print(df.head())

# 计算平均销售额
avg_sales = df['销售额'].mean()
print(f'平均销售额: {avg_sales:.2f}')`,
    answerCode: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# 生成模拟数据
np.random.seed(42)
data = {
    '日期': pd.date_range('2023-01-01', periods=30),
    '销售额': np.random.randint(1000, 5000, 30),
    '访问量': np.random.randint(100, 500, 30)
}

df = pd.DataFrame(data)

# 在这里编写你的分析代码
print(df.head())

# 计算平均销售额
avg_sales = df['销售额'].mean()
print(f'平均销售额: {avg_sales:.2f}')

# 计算平均访问量
avg_visits = df['访问量'].mean()
print(f'平均访问量: {avg_visits:.2f}')

# 计算销售额和访问量的相关系数
correlation = df['销售额'].corr(df['访问量'])
print(f'销售额和访问量的相关系数: {correlation:.2f}')

# 绘制销售额趋势图
plt.figure(figsize=(10, 6))
plt.plot(df['日期'], df['销售额'], label='销售额')
plt.plot(df['日期'], df['访问量'], label='访问量')
plt.title('销售额和访问量趋势')
plt.xlabel('日期')
plt.ylabel('数值')
plt.legend()
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()`,
    testCases: [
      {
        input: '',
        expectedOutput: ''
      }
    ]
  }
];

export const problemSets = {
  'python-basics': pythonBasicsProblems,
  'numpy': numpyProblems,
  'pandas': pandasProblems,
  'matplotlib': matplotlibProblems,
  'advanced-analytics': advancedAnalyticsProblems,
  'ml-basics': mlBasicsProblems,
  'advanced-viz': advancedVizProblems,
  'comprehensive': comprehensiveProblems
};
